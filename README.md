# wisp-golf-card

[![make.fun · u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7.svg)](https://make.fun/bounty/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)
[![rank](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7/mist260314/wisp-golf-card/rank.svg)](https://make.fun/bounty/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)
[![reward](https://make.fun/badge/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7/mist260314/wisp-golf-card/reward.svg)](https://make.fun/bounty/u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-draw-your-wisp-open-golf-card-49dd4ad7)

## Draw Your Wisp Open Golf Card

One original picture for the make.fun bounty of the same name.
A collectible card in an ornate gold-and-emerald frame, its
banner shapes left blank, holds an original wisp: a small
glowing mint-green spirit of swirling flame with a wispy
tapering tail, wearing a tiny golf visor and finishing a
triumphant swing above a manicured green at dusk. A sparkling
trail arcs from its club down to the ball settling beside the
hole and its red flag, with pine hills, a still lake and a
sunset sky behind. Glossy fantasy card illustration, no text,
letters or numbers anywhere in the frame.

The finished illustration is `entry.png` (768x768, under the
1 MiB gate). `main.ts` is only the delivery mechanism: it
verifies the PNG signature, the byte limit and the 1024x1024
side limit, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares it
against the source so the judged frame is exactly the shipped
frame, every run.

Delivery is deliberately paranoid: besides the signature and
size gates, the program checks that the first PNG chunk is
IHDR and that the stream ends with IEND, so a truncated copy
of the wisp card fails loudly instead of being judged as a
half-finished picture.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
wisp open, card dealt: entry.png 768x768 (square), 773069 bytes, verified byte for byte
```
