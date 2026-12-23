import type { IFileUpload } from "#application/ports/services/IFileUpload.js";
import { requireFeature } from "#config/features.config.js";
import { v2 as cloudinary } from "cloudinary";
import { randomUUID } from "crypto";
import streamifier from "streamifier";
export class CloudinaryFileUploadService implements IFileUpload {
  private configured = false;

  private configure(): void {
    requireFeature("CLOUDINARY_ENABLED", "Cloudinary profile photos");
    if (this.configured) return;

    const { CLOUDINARY_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
      process.env;
    if (!CLOUDINARY_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
      throw new Error(
        "Set CLOUDINARY_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to enable Cloudinary"
      );
    }

    cloudinary.config({
      cloud_name: CLOUDINARY_NAME,
      api_key: CLOUDINARY_API_KEY,
      api_secret: CLOUDINARY_API_SECRET,
    });
    this.configured = true;
  }

  async upload(
    document: {
      buffer: Buffer;
      mimetype: string;
      originalname: string;
    },
    secured: boolean = false
  ): Promise<string> {
    this.configure();
    const publicId = randomUUID();

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: "image",
          public_id: publicId,
          type: secured ? "authenticated" : "upload",
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }
          if (!result?.public_id) {
            return reject(new Error("Upload Failed"));
          }

          resolve(result.public_id);
        }
      );

      streamifier.createReadStream(document.buffer).pipe(uploadStream);
    });
  }

  async getFileUrl(
    filename: string,
    secured: boolean = false
  ): Promise<string> {
    this.configure();
    return cloudinary.url(filename, {
      secure: true,
      resource_type: "image",
      sign_url: secured,
      type: secured ? "authenticated" : "upload",
    });
  }
}
