import { NextFunction, Request, Response } from "express";
import { AnyZodObject, ZodError } from "zod";
import { ApiResponse, ErrorType, HttpStatus } from "..";

type RequestParts = "body" | "query" | "params";

export function validate(schema: Partial<Record<RequestParts, AnyZodObject>>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (schema.body) {
        req.body = schema.body.parse(req.body);
      }
      if (schema.query) {
        req.query = schema.query.parse(req.query);
      }
      if (schema.params) {
        req.params = schema.params.parse(req.params);
      }
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return res.status(HttpStatus.BAD_REQUEST).json(
          ApiResponse.fail("api.validation.failed", ErrorType.VALIDATION_ERROR, { issues: err.issues.map(issue => {
            return {
              field: issue.path.join("."),
              message: issue.message
            }
          })})
        );
      }
      next(err);
    }
  };
}


