import { NextFunction, Request, Response } from "express";

const getStatusCode = (err: unknown): number => {
  if (typeof err === "object" && err !== null) {
    const status =
      "status" in err && typeof err.status === "number"
        ? err.status
        : undefined;
    const statusCode =
      "statusCode" in err && typeof err.statusCode === "number"
        ? err.statusCode
        : undefined;

    const resolved = status ?? statusCode;
    if (resolved !== undefined && resolved >= 400 && resolved < 600) {
      return resolved;
    }
  }

  return 500;
};


export const globalErrorHandler = (
    _err : unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    })
}