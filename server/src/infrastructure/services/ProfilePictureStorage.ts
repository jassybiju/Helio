import type { IFileUpload } from "#application/ports/services/IFileUpload.js";
import { isFeatureEnabled } from "#config/features.config.js";

const CLOUDINARY_PREFIX = "cloudinary:";

export class ProfilePictureStorage implements IFileUpload {
  constructor(
    private readonly cloudinary: IFileUpload,
    private readonly s3: IFileUpload
  ) {}

  async upload(
    document: Parameters<IFileUpload["upload"]>[0]
  ): Promise<string> {
    if (!isFeatureEnabled("CLOUDINARY_ENABLED")) {
      return this.s3.upload(document);
    }

    const publicId = await this.cloudinary.upload(document, true);
    return CLOUDINARY_PREFIX + publicId;
  }

  async getFileUrl(key: string): Promise<string> {
    if (!key.startsWith(CLOUDINARY_PREFIX)) {
      return this.s3.getFileUrl(key);
    }
    if (!isFeatureEnabled("CLOUDINARY_ENABLED")) return "";

    return this.cloudinary.getFileUrl(
      key.slice(CLOUDINARY_PREFIX.length),
      true
    );
  }
}
