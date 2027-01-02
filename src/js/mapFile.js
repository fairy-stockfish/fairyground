// Latin-1 only
export function StringToUint8Array(str) {
  if (typeof str != "string") {
    throw TypeError();
  }
  const uint8 = new Uint8Array(str.length);
  let i = 0;
  for (i = 0; i < str.length; i++) {
    uint8[i] = str.charCodeAt(i);
  }
  return uint8;
}

// Latin-1 only
export function Uint8ArrayToString(buffer) {
  if (!(buffer instanceof Uint8Array)) {
    throw TypeError();
  }
  const CHUNK = 32768;
  let s = [];
  for (let i = 0; i < buffer.length; i += CHUNK) {
    s.push(String.fromCharCode(...buffer.subarray(i, i + CHUNK)));
  }
  return s.join("");
}

function Int32ToUint8(number) {
  if (typeof number != "number") {
    throw TypeError();
  }
  let num = number;
  if (number > 0x7fffffff) {
    num = 0x7fffffff;
  } else if (number < 0) {
    num = 0;
  }
  return [
    num & 0xff,
    (num & 0xff00) >> 8,
    (num & 0xff0000) >> 16,
    (num & 0x7f000000) >> 24,
  ];
}

// Latin-1 only
function StringToValue(string) {
  if (typeof string != "string") {
    throw TypeError();
  }
  if (typeof string != "string") {
    throw TypeError();
  }
  const uint8 = StringToUint8Array(`    ${string}`);
  const length_uint8 = Int32ToUint8(string.length);
  uint8[0] = length_uint8[0];
  uint8[1] = length_uint8[1];
  uint8[2] = length_uint8[2];
  uint8[3] = length_uint8[3];
  return uint8;
}

export function MapToArrayBuffer(map) {
  if (!(map instanceof Map)) {
    throw TypeError();
  }
  let entries = [];
  let byte_length = 0;
  let _value;
  map.forEach((value, key) => {
    if (typeof key == "string" && typeof value == "string") {
      _value = StringToValue(key);
      byte_length += _value.length;
      entries.push(_value);
      _value = StringToValue(value);
      byte_length += _value.length;
      entries.push(_value);
    }
  });
  const result = new Uint8Array(byte_length);
  let i;
  byte_length = 0;
  for (i = 0; i < entries.length; i++) {
    result.set(entries[i], byte_length);
    byte_length += entries[i].length;
  }
  return result.buffer;
}

export function ArrayBufferToMap(FileArrayBuffer) {
  if (!(FileArrayBuffer instanceof ArrayBuffer)) {
    throw TypeError();
  }
  const uint8 = new Uint8Array(FileArrayBuffer);
  const result = new Map([["", ""]]);
  let i = 0;
  let state = 0;
  let length = 0;
  let key;
  let value;
  result.clear();
  while (i < uint8.length) {
    if (uint8.length - i < 4) {
      console.error("File is truncated.");
      return null;
    }
    length =
      uint8[i] |
      (uint8[i + 1] << 8) |
      (uint8[i + 2] << 16) |
      (uint8[i + 3] << 24);
    i += 4;
    if (i + length > uint8.length) {
      console.error("File is truncated.");
      return null;
    }
    if (state == 0) {
      key = Uint8ArrayToString(uint8.subarray(i, i + length));
      state = 1;
    } else if (state == 1) {
      value = Uint8ArrayToString(uint8.subarray(i, i + length));
      result.set(key, value);
      state = 0;
    } else {
      return null;
    }
    i += length;
  }
  if (state == 1) {
    console.error("File is truncated.");
    return null;
  }
  return result;
}
