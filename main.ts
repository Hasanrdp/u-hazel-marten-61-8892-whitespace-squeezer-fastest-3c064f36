// Whitespace Squeezer: collapse every run of spaces/tabs to one space and
// trim both ends of every line, preserving LF structure exactly.
// One in-place pass over the raw bytes: UTF-8 multibyte sequences never
// contain bytes 9, 10 or 32, so no decoding is needed and every other
// byte (VT, FF, NBSP, BOM, ...) passes through untouched.
// Inner loops copy content runs and skip blank runs whole; a blank run
// earns its single space only when real content follows it on the line.
// The input is copied into a buffer with one sentinel LF appended, so the
// inner loops need no bounds checks (the sentinel is never emitted: the
// outer loop stops at the true length).
const fs = require("node:fs");

const name = fs.readdirSync("/input")[0];
const raw = fs.readFileSync("/input/" + name);
const n = raw.length;
const buf = Buffer.allocUnsafe(n + 1);
raw.copy(buf);
buf[n] = 10;
let w = 0;
let i = 0;
let hasContent = 0; // current line already holds a non-blank byte
while (i < n) {
  const runStart = i;
  while (buf[i] > 32) buf[w++] = buf[i++];
  if (i > runStart) hasContent = 1;
  if (i >= n) break;
  const b = buf[i];
  if (b === 32 || b === 9) {
    while (buf[i] === 32 || buf[i] === 9) i++;
    if (hasContent === 1 && i < n && buf[i] !== 10) buf[w++] = 32;
  } else if (b === 10) {
    buf[w++] = 10;
    i++;
    hasContent = 0;
  } else {
    // A byte below space that is not tab/LF (VT, FF, ...) is content.
    buf[w++] = b;
    i++;
    hasContent = 1;
  }
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", buf.subarray(0, w));
