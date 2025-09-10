import { z } from "zod";

export const GeneratePdfDto = z.object({
  source_type: z.enum(["url", "string", "file"], { required_error: "api.validation.source_type.required" }),
  content: z.string({ required_error: "api.validation.content.required" }),
  page_size: z.enum(["A0","A1","A2","A3","A4","A5"], { required_error: "api.validation.page_size.required" }),
  orientation: z.enum(["Landscape","Portrait"], { required_error: "api.validation.orientation.required" }),
  product: z.literal("fast-parcel")
});

export type GeneratePdfDtoInput = z.infer<typeof GeneratePdfDto>;


