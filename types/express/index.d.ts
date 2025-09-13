import type { APIGatewayProxyEvent, Context } from "aws-lambda";

declare global {
  namespace Express {
    interface Request {
      apiGateway?: {
        event: APIGatewayProxyEvent;
        context: Context;
      };
    }
  }
}
