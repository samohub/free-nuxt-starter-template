import { isUser } from "../utils/middleware/isUser";

export default defineEventHandler({
  handler: (event) => {
    return {
      ok: true,
      message: "Service is up"
    };
  }
});
