// The microphone side of a call with the robot: turns what the browser hears into 16 kHz, 16-bit sound in pieces of 40 ms.
const RATE = 16000;
class RobotMic extends AudioWorkletProcessor {
  constructor() {
    super();
    this.piece = new Int16Array(RATE / 25);
    this.n = 0; // samples in the piece
    this.due = 0; // how far the 16 kHz clock has got, counted in steps of 1/sampleRate
    this.sum = 0;
    this.seen = 0;
  }
  process([input]) {
    for (const sample of input[0] ?? []) {
      this.sum += sample;
      this.seen++;
      for (this.due += RATE; this.due >= sampleRate; this.due -= sampleRate) {
        // the average of the samples since the last one also takes out tones that 16 kHz can't hold
        if (this.seen) this.value = Math.max(-1, Math.min(1, this.sum / this.seen));
        this.sum = this.seen = 0;
        this.piece[this.n++] = this.value * 32767;
        if (this.n < this.piece.length) continue;
        this.port.postMessage(this.piece.buffer, [this.piece.buffer]);
        this.piece = new Int16Array(RATE / 25);
        this.n = 0;
      }
    }
    return true;
  }
}
registerProcessor("robot-mic", RobotMic);
