const lzma_c = require("lzma-web/dist/compress.js");

const BASE64_encode_replacer1 = new RegExp("\\+", "g");
const BASE64_encode_replacer2 = new RegExp("\\/", "g");

function CharCodeToString(Codes) {
  if (!(Codes instanceof Uint8Array)) {
    throw TypeError();
  }
  const CHUNK = 32768;
  let s = [];
  for (let i = 0; i < Codes.length; i += CHUNK) {
    s.push(String.fromCharCode(...Codes.subarray(i, i + CHUNK)));
  }
  return s.join("");
}

function ArrayToBase64(DataArray) {
  if (!(DataArray instanceof Uint8Array)) {
    throw TypeError();
  }
  return btoa(CharCodeToString(DataArray))
    .replace(BASE64_encode_replacer1, "-")
    .replace(BASE64_encode_replacer2, "_");
}

export function EncodeQuery(Data) {
  if (typeof Data != "string") {
    throw TypeError();
  }
  return ArrayToBase64(lzma_c.compressSync(Data, 6));
}
