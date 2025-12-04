import type { H3Event } from "h3";

export const isUser = async function (event: H3Event) {
  const session = await getAuthSession(event);
  if (!session || !session.user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized"
    });
  }
  event.context.user = session.user;
  event.context.session = session.session;
};
