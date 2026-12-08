const lzmalib_c = require("lzma/src/lzma-c.js");
const lzmalib_d = require("lzma/src/lzma-d.js");

const BASE64_encode_replacer1 = new RegExp("\\+", "g");
const BASE64_encode_replacer2 = new RegExp("\\/", "g");

function ArrayToBase64(DataArray) {
  if (!(DataArray instanceof Array)) {
    throw TypeError();
  }
  let i = 0;
  for (i = 0; i < DataArray.length; i++) {
    DataArray[i] += 128;
  }
  return btoa(String.fromCharCode(...DataArray))
    .replace(BASE64_encode_replacer1, "-")
    .replace(BASE64_encode_replacer2, "_");
}

export function EncodeQuery(Data) {
  if (typeof Data != "string") {
    throw TypeError();
  }
  return ArrayToBase64(lzmalib_c.LZMA.compress(Data));
}

const BASE64_decode_replacer1 = new RegExp("-", "g");
const BASE64_decode_replacer2 = new RegExp("_", "g");

function Base64ToArray(Base64String) {
  if (typeof Base64String != "string") {
    throw TypeError();
  }
  let decoded = atob(
    Base64String.replace(BASE64_decode_replacer1, "+").replace(
      BASE64_decode_replacer2,
      "/",
    ),
  );
  let result = [];
  let i = 0;
  for (i = 0; i < decoded.length; i++) {
    result.push(decoded.charCodeAt(i) - 128);
  }
  return result;
}

export function DecodeQuery(Query) {
  if (typeof Query != "string") {
    throw TypeError();
  }
  if (Query == "") {
    return "";
  }
  return lzmalib_d.LZMA.decompress(Base64ToArray(Query));
}
