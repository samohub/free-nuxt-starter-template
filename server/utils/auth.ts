import { auth } from "~~/lib/auth";
import { H3Event } from "h3";

export const getAuthSession = async (event: H3Event) => {
  const headers = event.headers;
  const session = await auth.api.getSession({
    headers
  });
  return session;
};

export const requireSession = async (event: H3Event) => {
  const session = await getAuthSession(event);
  if (!session || !session.user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized"
    });
  }
  return session;
};

export const getUser = async (event: H3Event) => {
  const session = await auth.api.getSession({
    headers: event.headers
  });
  if (!session || !session.user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized"
    });
  }
  return session.user;
};

export const requireAuth = async (event: H3Event) => {
  const session = await getAuthSession(event);
  if (!session || !session.user) {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized"
    });
  }
  // Save the session to the event context for later use
  event.context.user = session.user;
  return session.user as User;
};

export const getOrganizationId = async (event: H3Event) => {
  const session = await requireSession(event);

  if (!session?.session.activeOrganizationId) {
    throw createError({
      statusCode: 400,
      statusMessage: "No active organization found. Please select an organization."
    });
  }

  return session.session.activeOrganizationId;
};
