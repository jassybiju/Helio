import { isFeatureEnabled, requireFeature } from "#config/features.config.js";
import type { IFileUpload } from "#application/ports/services/IFileUpload.js";
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
  type GetObjectCommandInput,
  type PutObjectCommandInput,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export class S3FileUploadService implements IFileUpload {
  private client?: S3Client;

  private getClient(): S3Client {
    const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
    const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
    if (!accessKeyId || !secretAccessKey) {
      throw new Error(
        "Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY to enable S3"
      );
    }

    return (this.client ??= new S3Client({
      region: process.env.S3_REGION || "ap-south-1",
      credentials: { accessKeyId, secretAccessKey },
    }));
  }

  async upload(_document: {
    buffer: Buffer;
    mimetype: string;
    originalname: string;
  }): Promise<string> {
    requireFeature("S3_ENABLED", "File uploads");
    const key = `${Date.now()}-${_document.originalname}`;
    const params: PutObjectCommandInput = {
      Bucket: process.env.S3_BUCKET || "bucket.helixo.private",
      Key: key,
      Body: _document.buffer,
      ContentType: _document.mimetype,
    };

    const cmd = new PutObjectCommand(params);
    await this.getClient().send(cmd);
    return key;
  }

  async getFileUrl(_key: string): Promise<string> {
    if (!isFeatureEnabled("S3_ENABLED")) return "";

    const getObjectParams: GetObjectCommandInput = {
      Bucket: process.env.S3_BUCKET || "bucket.helixo.private",
      Key: _key,
    };
    const cmd = new GetObjectCommand(getObjectParams);
    const url = await getSignedUrl(this.getClient(), cmd, { expiresIn: 3600 });
    return url;
  }
}
