
import { UploadError } from "./core.mjs";
import decodePng from "https://esm.sh/@jsquash/png@2.2.0/decode.js";
import decodeJpeg from "https://esm.sh/@jsquash/jpeg@1.2.0/decode.js";
import decodeWebp from "https://esm.sh/@jsquash/webp@1.2.0/decode.js";

export async function validateImageBytes(bytes, mime) {
  try {
    let result;
    if (mime === "image/png") {
      result = await decodePng(bytes);
    } else if (mime === "image/jpeg") {
      result = await decodeJpeg(bytes);
    } else if (mime === "image/webp") {
      result = await decodeWebp(bytes);
    } else {
      throw new UploadError("UPLOAD_UNSUPPORTED_IMAGE");
    }

    const { width, height } = result;
    if (width > 4096 || height > 4096 || width * height > 16000000) {
      throw new UploadError("UPLOAD_IMAGE_DIMENSIONS");
    }

    return { width, height };
  } catch (err) {
    if (err instanceof UploadError) throw err;
    throw new UploadError("UPLOAD_IMAGE_DECODE_FAILED");
  }
}

