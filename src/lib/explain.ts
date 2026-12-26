/**
 * Steps of an explaining drawing. A part says in which steps it shows, is marked or stands where:
 * "2-" from step 2 to the end, "1-3", "2,4" for show and mark, "1:0,0 3:120,0" for places (each holds until the next one).
 * STILL is the complete picture, drawn by the server and shown before and without any motion. Only open ranges ("2-") are in it.
 */
export const STILL = 1000;

export const inStep = (spec: string, step: number) =>
  spec.split(",").some((part) => {
    const [a, b] = part.split("-");
    return step >= Number(a) && step <= (b === undefined ? Number(a) : b === "" ? STILL : Number(b));
  });

export const placeAt = (spec: string, step: number) => {
  let place = "0,0";
  for (const part of spec.split(" ")) {
    const [k, xy] = part.split(":");
    if (step >= Number(k)) place = xy;
  }
  const [x, y] = place.split(",");
  return `translate(${x}px,${y}px)`;
};
