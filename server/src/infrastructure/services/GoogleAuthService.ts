import { requireFeature } from "#config/features.config.js";
import type { IGoogleAuthService } from "#application/ports/services/IGoogleAuthService.js";
import { AppError } from "#shared/errors/AppError.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";
import { OAuth2Client } from "google-auth-library";

export class GoogleAuthService implements IGoogleAuthService {
  private readonly client = new OAuth2Client();

  async verifyCredentials(credentials: string): Promise<{
    googleId: string;
    email: string;
    name: string;
    picture: string;
  }> {
    const audience = process.env.GOOGLE_CLIENT_ID;
    requireFeature("GOOGLE_AUTH_ENABLED", "Google sign-in");
    if (!audience)
      throw new Error("Set GOOGLE_CLIENT_ID to enable Google sign-in");

    const ticket = await this.client.verifyIdToken({
      idToken: credentials,
      audience,
    });

    const payload = ticket.getPayload();
    if (!payload)
      throw new AppError("Invalid Google Credentials", HTTPStatus.BAD_REQUEST);

    return {
      googleId: payload.sub,
      email: payload.email!,
      name: payload.name!,
      picture: payload.picture!,
    };
  }
}
