
import { UploadError } from "./core.mjs";
import { imageHeader } from './image-header.mjs';
import decodePng from "https://esm.sh/@jsquash/png@2.2.0/decode.js";
import decodeJpeg from "https://esm.sh/@jsquash/jpeg@1.2.0/decode.js";
import decodeWebp from "https://esm.sh/@jsquash/webp@1.2.0/decode.js";

export async function validateImageBytes(bytes, mime) {
  const expected = imageHeader(bytes, mime);
  try {
    let result;
    if (mime === "image/png") {
      if (bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4E || bytes[3] !== 0x47) throw new UploadError("UPLOAD_IMAGE_POLYGLOT");
      result = await decodePng(bytes);
    } else if (mime === "image/jpeg") {
      if (bytes[0] !== 0xFF || bytes[1] !== 0xD8 || bytes[2] !== 0xFF) throw new UploadError("UPLOAD_IMAGE_POLYGLOT");
      result = await decodeJpeg(bytes);
    } else if (mime === "image/webp") {
      if (bytes[0] !== 0x52 || bytes[1] !== 0x49 || bytes[2] !== 0x46 || bytes[3] !== 0x46) throw new UploadError("UPLOAD_IMAGE_POLYGLOT");
      result = await decodeWebp(bytes);
    } else {
      throw new UploadError("UPLOAD_UNSUPPORTED_IMAGE");
    }

    const { width, height } = result;
    if (width !== expected.width || height !== expected.height) {
      throw new UploadError("UPLOAD_IMAGE_DIMENSIONS");
    }

    return { width, height };
  } catch (err) {
    if (err instanceof UploadError) throw err;
    throw new UploadError("UPLOAD_IMAGE_DECODE_FAILED");
  }
}

