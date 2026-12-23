import { existsSync } from "node:fs";
import { join } from "node:path";

const FILE = "safayat-hossen-alif-cv.pdf";

/** Put the PDF at public/safayat-hossen-alif-cv.pdf and the "Download CV" buttons appear with the next build. */
export const CV_URL = existsSync(join(process.cwd(), "public", FILE)) ? `/${FILE}` : null;
