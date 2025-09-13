import { getCurrentInvoke } from '@codegenie/serverless-express';
import type { NextFunction, Request, Response } from "express";
import pkg from "../../package.json" with { type: "json" };
export const health = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  const lambdaContext  = getCurrentInvoke()

   console.log(lambdaContext.event); // AWS event
  console.log(lambdaContext.context); // AWS context
  res.status(200).json({
    method: req.method,
    url: req.url,
    ip: ip,
    version: pkg.version,
    lambdaEvent: lambdaContext.event ,
    lambdaContext: lambdaContext.context
  });
};
