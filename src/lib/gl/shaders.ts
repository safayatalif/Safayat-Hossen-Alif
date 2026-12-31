/** The shaders of the 3D scenes: one for objects, one for the shadow on the page, one that fills the shadow map. */

const HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;

const SHADOW = `
uniform sampler2D uDepth;
uniform sampler2DShadow uShade;
uniform vec4 uSoft; // texel, search radius, softness per depth, taps
float grain(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }
vec2 spot(int i,float n,float a){ float r=sqrt((float(i)+.5)/n),t=float(i)*2.3999632+a; return r*vec2(cos(t),sin(t)); }
/* 1 = fully lit. The further the thing that blocks the light, the softer the edge. */
float lit(vec3 s,float bias,float wide){
  if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.)))) return 1.;
  float a=grain(gl_FragCoord.xy)*6.2831853,sum=0.,hit=0.;
  for(int i=0;i<10;i++){
    float d=texture(uDepth,s.xy+spot(i,10.,a)*uSoft.y*wide).r;
    if(d<s.z-bias){ sum+=d; hit+=1.; }
  }
  if(hit<.5) return 1.;
  float r=clamp((s.z-sum/hit)*uSoft.z,uSoft.x*1.6,uSoft.y)*wide;
  int n=int(uSoft.w); float o=0.;
  for(int i=0;i<n;i++) o+=texture(uShade,vec3(s.xy+spot(i,uSoft.w,a)*r,s.z-bias));
  return o/uSoft.w;
}`;

export const OBJECT_VS = `${HEAD}
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in float s;
uniform mat4 uVP,uM,uSun;
uniform float uLift; // the shadow is looked up a little above the surface, so nothing shades itself
out vec3 vP,vN,vS;
flat out int vK;
void main(){
  vec4 w=uM*vec4(p,1.);
  vP=w.xyz; vN=mat3(uM)*n; vK=int(s+.5);
  vec4 q=uSun*vec4(w.xyz+normalize(vN)*uLift,1.); vS=q.xyz*.5+.5;
  gl_Position=uVP*w;
}`;

export const OBJECT_FS = `${HEAD}
in vec3 vP,vN,vS;
flat in int vK;
uniform vec3 uEye,uKey,uSky,uGround,uUp,uFront;
uniform vec4 uCol[8]; // colour, roughness
uniform vec4 uMat[8]; // metal, varnish, glow, light through thin paper
uniform vec4 uTint;   // colour laid over the object, amount
uniform vec4 uTone;   // key strength, fill strength, exposure, opacity
out vec4 o;
${SHADOW}
/* a plain studio: sky, floor, one large soft window beside the key light and a dim one opposite */
vec3 room(vec3 d,float rough){
  float u=dot(d,uUp);
  vec3 c=mix(uGround*.35,uSky*.42,smoothstep(-.5-rough*.4,.6+rough*.4,u));
  float w=mix(.05,.75,rough);
  float a=smoothstep(.80-w,.80+w*.35,dot(d,normalize(uKey+uUp*.25)));
  vec3 side=normalize(cross(uUp,uFront));
  float b=smoothstep(.86-w,.86+w*.4,dot(d,normalize(side*.9+uFront*.45+uUp*.2)));
  return c+vec3(1.)*(a*mix(1.5,.34,rough)+b*mix(.8,.14,rough));
}
void main(){
  vec4 col=uCol[vK],m=uMat[vK];
  vec3 N=normalize(vN),V=normalize(uEye-vP);
  if(!gl_FrontFacing) N=-N;
  vec3 base=mix(col.rgb,uTint.rgb,uTint.a);
  float rough=clamp(col.a,.08,1.),metal=m.x;
  vec3 L=uKey,H=normalize(L+V);
  float nl=dot(N,L),nv=max(dot(N,V),1e-3),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
  float shade=nl>-.05?lit(vS,.0008+.0016*(1.-max(nl,0.)),1.):0.;
  float day=clamp(nl,0.,1.)*shade;
  vec3 F0=mix(vec3(.04),base,metal),dif=base*(1.-metal);
  float a=rough*rough,a2=a*a,dn=nh*nh*(a2-1.)+1.;
  float D=a2/(3.14159*dn*dn),k=a*.5;
  float G=.25/((nv*(1.-k)+k)*(max(nl,0.)*(1.-k)+k)+1e-4);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 key=vec3(1.,.972,.93)*uTone.x;
  vec3 c=(dif*.95+min(D*G,8.)*F*1.2)*key*day;
  float through=m.w*max(-nl,0.)*.55;
  c+=dif*key*through;
  /* light from everywhere, held back where the object hides the sky */
  float open=mix(.55,1.,shade)*mix(.6,1.,smoothstep(-.9,.6,dot(N,uUp)));
  vec3 fill=mix(uGround,uSky,dot(N,uUp)*.5+.5)+.16*max(dot(N,uFront),0.);
  c+=dif*fill*uTone.y*open;
  vec3 R=reflect(-V,N);
  vec3 Fr=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
  c+=room(R,rough)*Fr*open*mix(.9,1.15,metal);
  float coat=m.y*(.04+.96*pow(1.-nv,5.));
  c=mix(c,room(R,.12)*mix(.55,1.,shade),coat);
  c+=base*m.z;
  c*=uTone.z;
  c=c*(1.+c*.12)/(1.+c*.3);          // soft shoulder, keeps the theme colours
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(grain(gl_FragCoord.xy)-.5)/255.;
  o=vec4(c,1.)*uTone.w;
}`;

export const FLOOR_VS = `${HEAD}
layout(location=0) in vec3 p;
uniform mat4 uVP,uM,uSun;
out vec3 vS; out vec2 vE;
void main(){
  vec4 w=uM*vec4(p,1.);
  vec4 q=uSun*w; vS=q.xyz*.5+.5; vE=p.xy;
  gl_Position=uVP*w;
}`;

/* only the shadow is drawn, so the page itself stays the floor */
export const FLOOR_FS = `${HEAD}
in vec3 vS; in vec2 vE;
uniform vec4 uInk; // colour, strength
out vec4 o;
${SHADOW}
void main(){
  float d=1.-lit(vS,.0012,1.);
  vec2 e=smoothstep(vec2(1.),vec2(.72),abs(vE));
  d*=e.x*e.y;
  float a=d*uInk.a+(grain(gl_FragCoord.xy+7.)-.5)/255.*step(.002,d);
  o=vec4(uInk.rgb*a,a);
}`;

export const DEPTH_VS = `${HEAD}
layout(location=0) in vec3 p;
uniform mat4 uM,uSun;
void main(){ gl_Position=uSun*uM*vec4(p,1.); }`;
export const DEPTH_FS = `${HEAD}
void main(){}`;
