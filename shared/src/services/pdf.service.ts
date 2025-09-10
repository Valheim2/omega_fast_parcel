import { Service } from "typedi";
import { resolvePdfApiKey, resolvePdfApiUrl } from "../config/pdf";
import { GeneratePdfDtoInput } from "../dtos/pdf.dto";

@Service()
export class PdfService {
  async generate(body: GeneratePdfDtoInput) {
    const res = await fetch(resolvePdfApiUrl() ?? "", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": resolvePdfApiKey() ?? ""
      },
      body: JSON.stringify(body)
    } as any);
    if (!res.ok) throw new Error(`PDF_API_ERROR:${res.status}`);
    const json = await res.json();
    return { download_url: json.download_url as string, success: Boolean(json.success) };
  }
}


