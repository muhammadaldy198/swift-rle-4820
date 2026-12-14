# Tiny RLE - Run Length Encoding

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) [![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/muhammadaldy198/amber-fox-2003/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/muhammadaldy198/amber-fox-2003/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A minimal Node.js 22 implementation of run-length encoding for the make.fun code golf challenge.

## Specification

Reads input files from `/input/<id>.in` and writes output to `/output/<id>.out`. Each input file contains:
- Line 1: T (1..100) - number of test cases
- Next T lines: non-empty uppercase strings (length 1..10000)

Output format: T lines of run-length encoded strings as `<count><char>`, e.g., `AAABBC` → `3A2B1C`.

## Usage

```bash
node main.mjs
```

The script automatically processes all `.in` files in `/input` and writes corresponding `.out` files to `/output`.

## Testing

```bash
node test.mjs
```

Tests include:
- Sample cases (AAABBC, ZZZZZ, ABBBAA)
- Edge cases: single character, 10000-character runs, alternating characters
- T=100 (maximum test cases)
- Multiple input files

## Implementation

**Size:** 223 bytes

The solution uses Node.js built-in modules only, optimized for minimal byte count through:
- Single-character import aliases
- Arrow function shorthand
- Regex-based run matching with `.replace()`
- Buffer-to-string coercion with `+''`
- Path manipulation with `.slice()` instead of `.replace()`

## Repository

**Name:** amber-fox-2003
