import { Container } from "typedi";

let pdfApiKey: string | undefined;
let pdfApiUrl: string | undefined;

export function setPdfApiKey(secret: string): void {
  pdfApiKey = secret;
}

export function setPdfApiUrl(secret: string): void {
  pdfApiUrl = secret;
}

export function resolvePdfApiKey(): string | undefined {
  try {
    const viaContainer = (Container as any)?.has?.("pdfApiKey") ? Container.get<string>("pdfApiKey") : undefined;
    return pdfApiKey ?? viaContainer ?? process.env.PDF_API_KEY;
  } catch {
    return pdfApiKey ?? process.env.PDF_API_KEY;
  }
}

export function resolvePdfApiUrl(): string | undefined {
  try {
    const viaContainer = (Container as any)?.has?.("pdfApiUrl") ? Container.get<string>("pdfApiUrl") : undefined;
    return pdfApiUrl ?? viaContainer ?? process.env.PDF_API_URL;
  } catch {
    return pdfApiUrl ?? process.env.PDF_API_URL;
  }
}


