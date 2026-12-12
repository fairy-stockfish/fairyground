const lzmalib_d = require("lzma/src/lzma-d.js");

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
