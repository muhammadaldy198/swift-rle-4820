# Tiny RLE - Run Length Encoding

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) [![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/muhammadaldy198/swift-rle-4820/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/muhammadaldy198/swift-rle-4820/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

## Description

A minimal Node.js implementation of run-length encoding (RLE) compression. This solution reads input files, strips the first line, and encodes consecutive character sequences into a compact format where each run is represented as `{count}{character}`.

## Approach

The implementation uses a single-line JavaScript solution that:
- Discovers input files using `fs.globSync`
- Removes the first line of input (instruction line)
- Applies RLE transformation using regex replacement: consecutive identical characters are replaced with their count followed by the character
- Writes output to the corresponding `/output/` directory

The regex pattern `/(.)\1*/g` matches a character and all consecutive repetitions, then replaces them with the count and character.

## Running

```bash
node main.ts
```

The script automatically processes all files in `/input/*` and writes encoded output to `/output/*`.

## License

MIT
