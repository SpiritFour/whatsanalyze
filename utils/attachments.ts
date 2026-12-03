import * as JSZip from "jszip";
import { findsAttachment } from "~/utils/messengers";

// eslint's no-unused-vars doesn't understand TS enum members (the config only
// wires up @typescript-eslint/parser, not its lint rules) — these are used
// throughout this file as MimeTypeGroup.image etc.
/* eslint-disable no-unused-vars */
export enum MimeTypeGroup {
  image,
  video,
  audio,
  other,
}
/* eslint-enable no-unused-vars */

interface MimeTypeData {
  mimeType: string | undefined;
  mimeTypeGroup: MimeTypeGroup;
  mimeTypeEnding: string;
  renderInPDF: boolean;
}
export interface Attachment {
  mimeTypeData: MimeTypeData;
  src?: Uint8Array;
  fileName: string;
  width?: number;
  height?: number;
}

export interface AttachmentSource {
  name: string;
  // The JSZip entry itself, so media is only decompressed once it is rendered.
  zipEntry?: JSZip.JSZipObject;
  // Set instead of `zipEntry` when a plain list of files was uploaded.
  decompressedData?: Uint8Array;
}

function getMimeType(fileName: string): MimeTypeData {
  function _internal() {
    if (/\.jpe?g$/.test(fileName) || fileName.endsWith(".png")) {
      return {
        mimeTypeGroup: MimeTypeGroup.image,
        renderInPDF: true,
      };
    }
    if (
      fileName.endsWith(".gif") ||
      fileName.endsWith(".webp") ||
      fileName.endsWith(".svg")
    ) {
      return { mimeTypeGroup: MimeTypeGroup.image, renderInPDF: false };
    }

    if (fileName.endsWith(".mp4") || fileName.endsWith(".webm")) {
      return { mimeTypeGroup: MimeTypeGroup.audio, renderInPDF: false };
    }
    if (
      fileName.endsWith(".mp3") ||
      fileName.endsWith(".m4a") ||
      fileName.endsWith(".opus") ||
      fileName.endsWith(".wav")
    ) {
      return { mimeTypeGroup: MimeTypeGroup.audio, renderInPDF: false };
    }
    // unknown file
    return { mimeTypeGroup: MimeTypeGroup.other, renderInPDF: false };
  }

  const internalData = _internal();
  const mimeTypeEnding = fileName.split(".").pop() || "";
  return {
    mimeTypeEnding,
    ...internalData,
    mimeType: internalData.mimeTypeGroup + "/" + mimeTypeEnding,
  };
}

async function renderAttachment(
  fileName: string,
  attachmentData?: Uint8Array,
): Promise<Attachment> {
  // if the attachmentData is null (because we were not able to find the file)
  // we set the mimetype to the same format as an unknown file
  const mimeTypeData: MimeTypeData = attachmentData
    ? getMimeType(fileName)
    : {
        mimeTypeGroup: MimeTypeGroup.other,
        mimeTypeEnding: fileName.split(".").pop() || "",
        mimeType: MimeTypeGroup.other + "/" + fileName.split(".").pop(),
        renderInPDF: false,
      };

  let width, height;
  if (mimeTypeData.mimeTypeGroup === MimeTypeGroup.image && attachmentData) {
    // some WhatsApp exports carry odd endings (e.g. `.jpe`) — always hand the
    // decoder a real image mime so createImageBitmap can sniff the container
    const blob = new Blob([attachmentData], {
      type: mimeTypeData.mimeTypeEnding === "png" ? "image/png" : "image/jpeg",
    });

    // Decode failures (corrupt/heic/etc.) must not take down the whole PDF run:
    // fall back to renderInPDF=false so the message still renders as text.
    try {
      const bitmap = await createImageBitmap(blob);
      ((width = bitmap.width), (height = bitmap.height));
    } catch (error) {
      console.error("Attachment image decode failed for", fileName, error);
      mimeTypeData.renderInPDF = false;
    }
  }

  return {
    mimeTypeData,
    src: attachmentData,
    fileName: fileName,
    width,
    height,
  };
}

// raw bytes of an attachment, or undefined when the file is not part of the upload
export async function getAttachmentBytes(
  fileName: string,
  attachments: AttachmentSource[],
): Promise<Uint8Array | undefined> {
  // potentially this finds files that are a false match
  // but there is the case that the images are in the "zip" folder, so we need
  // to be sure to find em

  // The same lookup the importer tests make (tests/importers).
  const data = attachments.filter((file) =>
    findsAttachment(fileName, [file.name]),
  );

  if (data.length === 0) return undefined;

  // `async` reads both deflated and stored entries through JSZip's own
  // decompressor, rather than a hand-rolled pako inflate over its private
  // `_data.compressedContent` — which threw "invalid block type" on media
  // WhatsApp stores uncompressed, and "invalid distance too far back" on
  // some iOS-generated zips even after that case was special-cased.
  return data[0].zipEntry
    ? await data[0].zipEntry.async("uint8array")
    : data[0].decompressedData;
}

// gets attachment mimeType, src, and filename from attachments
export async function getAttachment(
  fileName: string,
  attachments: AttachmentSource[],
): Promise<Attachment> {
  // sometimes we can not find the attachment, renderAttachment handles that
  return renderAttachment(
    fileName,
    await getAttachmentBytes(fileName, attachments),
  );
}
