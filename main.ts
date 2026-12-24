// Draw Your Wisp Open Golf Card
//
// One-image entry for make.fun. The picture lives in this repo as
// entry.png: a collectible card in an ornate gold-and-emerald
// frame, its banner shapes left blank. Inside, an original wisp —
// a small glowing mint-green spirit of swirling flame with a
// wispy tapering tail — wears a tiny golf visor and finishes a
// triumphant swing above a manicured green at dusk. A sparkling
// trail arcs from its club down to the ball settling beside the
// hole and its red flag, with pine hills and a sunset lake
// behind. No text, letters or numbers anywhere in the frame.
//
// This program is the delivery mechanism, nothing more: it checks
// that entry.png really is a PNG inside the competition gate
// (at most 1 MiB, at most 1024x1024), then copies it byte for
// byte into MAKEFUN_OUTPUT_DIR so every run ships the identical
// frame the judges will compare.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const BYTE_LIMIT = 1_048_576; // 1 MiB
const SIDE_LIMIT = 1024; // pixels, either side
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`wisp-golf-card: ${reason}`);
}

function readSource(): Buffer {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length > BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png is not a PNG");
  }
  return bytes;
}

function readDimensions(bytes: Buffer): { width: number; height: number } {
  // The IHDR chunk starts right after the signature; width and
  // height are big-endian uint32 at byte offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) fail(`entry.png has no area: ${width}x${height}`);
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  return { width, height };
}

function verifyChunkLayout(bytes: Buffer): void {
  // The card only counts if the whole frame arrives: require the
  // IHDR chunk right after the signature and the IEND trailer at
  // the very end, so a cut-off copy can never masquerade as the
  // finished wisp card merely by staying under the byte limit.
  const ihdr = bytes.subarray(12, 16).toString("ascii");
  if (ihdr !== "IHDR") fail(`first chunk is ${ihdr}, not IHDR`);
  const trailer = bytes.subarray(bytes.length - 8, bytes.length - 4);
  if (trailer.toString("ascii") !== "IEND") {
    fail("entry.png has no IEND trailer; the card is truncated");
  }
}

const picture = readSource();
verifyChunkLayout(picture);
const { width, height } = readDimensions(picture);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const delivered = statSync(TARGET).size;
if (delivered !== picture.length) {
  fail(`copy truncated: wrote ${delivered} of ${picture.length} bytes`);
}

// Size alone could hide a same-length corruption, so compare the
// delivered bytes against the source before declaring success:
// the frame that gets judged must be the frame that was shipped.
if (!readFileSync(TARGET).equals(picture)) {
  fail("delivered entry.png differs from the source bytes");
}

const shape = width === height ? "square" : `${width}:${height}`;
console.log(
  `wisp open, card dealt: entry.png ${width}x${height} (${shape}), ` +
    `${picture.length} bytes, verified byte for byte`,
);
