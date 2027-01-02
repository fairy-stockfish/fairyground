const lzma_d = require("lzma-web/dist/decompress.js");

const BASE64_decode_replacer1 = new RegExp("-", "g");
const BASE64_decode_replacer2 = new RegExp("_", "g");

function Base64ToArray(Base64String) {
  if (typeof Base64String != "string") {
    throw TypeError();
  }
  const decoded = atob(
    Base64String.replace(BASE64_decode_replacer1, "+").replace(
      BASE64_decode_replacer2,
      "/",
    ),
  );
  const result = new Uint8Array(decoded.length);
  let i = 0;
  for (i = 0; i < decoded.length; i++) {
    result[i] = decoded.charCodeAt(i);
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
  return lzma_d.decompressSync(Base64ToArray(Query));
}
