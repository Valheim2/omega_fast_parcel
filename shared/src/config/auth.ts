import { Container } from "typedi";

let jwtSecretValue: string | undefined;

export function setJwtSecret(secret: string): void {
  jwtSecretValue = secret;
}

export function resolveJwtSecret(): string | undefined {
  try {
    const viaContainer = (Container as any)?.has?.("JWT_SECRET") ? Container.get<string>("JWT_SECRET") : undefined;
    return jwtSecretValue ?? viaContainer ?? process.env.JWT_SECRET;
  } catch {
    return jwtSecretValue ?? process.env.JWT_SECRET;
  }
}


