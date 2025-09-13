import { configure } from "@codegenie/serverless-express";
import type {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from "aws-lambda";
import type { NextFunction, Request, Response } from "express";
import { app } from "./app.js";

const handler = configure({
  app,
});

export const server = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    // Create a custom wrapper for the handler
    // Trick: monkey patch the request inside a middleware to attach event/context
    const addApiGatewayContextMiddleware = (
      req: Request,
      res: Response,
      next: NextFunction
    ) => {
      req.apiGateway = { event, context };
      next();
    };

    app.use(addApiGatewayContextMiddleware);
    const result = await handler(event, context, (error, result) => {
      if (error) {
        Promise.reject(error);
      } else {
        Promise.resolve(result as APIGatewayProxyResult);
      }
    });
    return result; // important!
  } catch (error) {
    console.error("Error in Lambda handler:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal Server Error" }),
    };
  }
};
