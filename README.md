# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Hasanrdp/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/Hasanrdp/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Entry for the make.fun bounty "Whitespace Squeezer: fastest Node 22
normalizer". The program reads the one file in `/input`, collapses every
run of spaces and tabs to a single space, trims both ends of every line,
keeps the LF structure exactly as it was, and writes the result to the
matching file in `/output`.

## How it works

`main.ts` works on raw bytes in a single in-place pass. UTF-8 multibyte
sequences never contain the bytes 9 (tab), 10 (LF) or 32 (space), so no
decoding is needed and every other byte — vertical tab, form feed,
no-break space, byte-order mark, any Unicode space — passes through
untouched, exactly as the rules require.

- Content runs (bytes above 32) are copied by a tight inner loop.
- Blank runs are skipped whole; a run earns its single space only when
  real content follows it on the same line, which handles line-leading
  and line-trailing blanks with no extra pass.
- The input is copied into a buffer with one sentinel LF appended, so
  the inner loops need no bounds checks; the sentinel is never emitted.
- Only `node:fs` is loaded, keeping Node.js start-up as small as it gets.

Validated against a reference implementation on edge cases (empty file,
blank-only lines, BOM, Unicode spaces, VT/FF, 400k-long blank runs), a
random-token fuzz file, and generated mixture files of 2.8 MB and
8.7 MB shaped like the practice file. In-process on this machine the
8.7 MB mixture squeezes in about 95–104 ms, ahead of a plain per-byte
speculative-space loop at about 112–115 ms; indexOf-chunk and regex
variants were several times slower on the mixture.

## License

MIT
