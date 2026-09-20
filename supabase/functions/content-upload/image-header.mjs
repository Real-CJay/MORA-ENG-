// Check the complete container and dimensions before allocating decoded pixels.
export function imageHeader(bytes, mime) {
  const bad = () => { throw new Error('UPLOAD_IMAGE_CONTAINER'); };
  if (!(bytes instanceof Uint8Array) || bytes.length < 12 || bytes.length > 2097152) bad();
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (at, n = 4) => String.fromCharCode(...bytes.subarray(at, at + n));
  let width, height;
  if (mime === 'image/png') {
    if (tag(0, 8) !== '\x89PNG\r\n\x1a\n') bad();
    let at = 8, data = false, ended = false, header = false;
    while (at + 12 <= bytes.length) {
      const size = v.getUint32(at), kind = tag(at + 4), end = at + 12 + size;
      if (end > bytes.length || !['IHDR','PLTE','tRNS','IDAT','IEND'].includes(kind)) bad();
      let crc = 0xffffffff;
      for (let j = at + 4; j < end - 4; j++) { crc ^= bytes[j]; for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0); }
      if (((crc ^ 0xffffffff) >>> 0) !== v.getUint32(end - 4)) bad();
      if (kind === 'IHDR') { if (header || at !== 8 || size !== 13) bad(); header = true; width = v.getUint32(at + 8); height = v.getUint32(at + 12); }
      if (kind === 'IDAT') data = true;
      if (kind === 'IEND') { if (size || !data || end !== bytes.length) bad(); ended = true; }
      at = end;
    }
    if (!ended || at !== bytes.length) bad();
  } else if (mime === 'image/jpeg') {
    if (v.getUint16(0) !== 0xffd8) bad();
    let at = 2, ended = false, scan = false;
    while (at < bytes.length) {
      if (bytes[at++] !== 0xff) bad(); while (bytes[at] === 0xff) at++;
      const marker = bytes[at++];
      if (marker === 0xd9) { if (at !== bytes.length || !scan) bad(); ended = true; break; }
      if (at + 2 > bytes.length) bad(); const size = v.getUint16(at);
      if (size < 2 || at + size > bytes.length) bad();
      if ((marker >= 0xe0 && marker <= 0xef && ![0xe0,0xee].includes(marker)) || marker === 0xfe) bad();
      if (marker === 0xe0 && (size < 16 || tag(at + 2, 5) !== 'JFIF\0' || size !== 16 + 3 * bytes[at + 14] * bytes[at + 15])) bad();
      if (marker === 0xee && (size !== 14 || tag(at + 2, 5) !== 'Adobe')) bad();
      if ([0xc0,0xc1,0xc2].includes(marker)) { if (size < 8 || width) bad(); height = v.getUint16(at + 3); width = v.getUint16(at + 5); }
      at += size;
      if (marker === 0xda) {
        scan = true;
        while (at < bytes.length) { if (bytes[at] !== 0xff) { at++; continue; } const next = bytes[at + 1]; if (next === 0 || (next >= 0xd0 && next <= 0xd7)) { at += 2; continue; } break; }
      }
    }
    if (!ended) bad();
  } else if (mime === 'image/webp') {
    if (tag(0) !== 'RIFF' || tag(8) !== 'WEBP' || v.getUint32(4, true) + 8 !== bytes.length) bad();
    let at = 12, data = 0, canvas;
    while (at + 8 <= bytes.length) {
      const kind = tag(at), size = v.getUint32(at + 4, true), p = at + 8;
      if (p + size > bytes.length || !['VP8X','VP8 ','VP8L','ALPH'].includes(kind)) bad();
      if (kind === 'VP8X' && (at !== 12 || size !== 10 || (bytes[p] & 0x3e) !== (bytes[p] & 0x10))) bad();
      if (kind === 'VP8X') canvas=[1+bytes[p+4]+(bytes[p+5]<<8)+(bytes[p+6]<<16),1+bytes[p+7]+(bytes[p+8]<<8)+(bytes[p+9]<<16)];
      if (kind === 'VP8 ') { if (size < 10 || tag(p + 3, 3) !== '\x9d\x01\x2a') bad(); width = v.getUint16(p + 6, true) & 0x3fff; height = v.getUint16(p + 8, true) & 0x3fff; data++; }
      if (kind === 'VP8L') { if (size < 5 || bytes[p] !== 0x2f) bad(); const bits = v.getUint32(p + 1, true); width = (bits & 0x3fff) + 1; height = ((bits >>> 14) & 0x3fff) + 1; data++; }
      at = p + size + (size & 1);
    }
    if (at !== bytes.length || data !== 1) bad();
    if (canvas && (canvas[0] !== width || canvas[1] !== height)) bad();
  } else bad();
  if (!width || !height || width > 4096 || height > 4096 || width * height > 16000000) throw new Error('UPLOAD_IMAGE_DIMENSIONS');
  return { width, height };
}
