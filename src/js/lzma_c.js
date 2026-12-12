const lzmalib_c = require("lzma/src/lzma-c.js");

const BASE64_encode_replacer1 = new RegExp("\\+", "g");
const BASE64_encode_replacer2 = new RegExp("\\/", "g");

function CharCodeToString(Codes) {
  if (!(Codes instanceof Array)) {
    throw TypeError();
  }
  const CHUNK = 32768;
  let s = [];
  for (let i = 0; i < Codes.length; i += CHUNK) {
    s.push(String.fromCharCode(...Codes.slice(i, i + CHUNK)));
  }
  return s.join("");
}

function ArrayToBase64(DataArray) {
  if (!(DataArray instanceof Array)) {
    throw TypeError();
  }
  let i = 0;
  for (i = 0; i < DataArray.length; i++) {
    DataArray[i] += 128;
  }
  return btoa(CharCodeToString(DataArray))
    .replace(BASE64_encode_replacer1, "-")
    .replace(BASE64_encode_replacer2, "_");
}

export function EncodeQuery(Data) {
  if (typeof Data != "string") {
    throw TypeError();
  }
  return ArrayToBase64(lzmalib_c.LZMA.compress(Data));
}
