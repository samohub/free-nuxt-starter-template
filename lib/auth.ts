import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { useDrizzle } from "../server/utils/useDrizzle";
import { organization } from "better-auth/plugins";
import { apiKey } from "better-auth/plugins";
import { openAPI } from "better-auth/plugins";
import * as schema from "./database/schema";
import { eq } from "drizzle-orm";

export const auth = betterAuth({
  plugins: [
    organization({
      organizationHooks: {
        afterCreateOrganization: async ({ organization, member, user }) => {
          await useDrizzle()
            .update(schema.session)
            .set({ activeOrganizationId: organization.id })
            .where(eq(schema.session.userId, user.id));
        }
      }
    }),
    apiKey({
      enableMetadata: true
    }),
    openAPI()
  ],
  trustedOrigins: [process.env.NUXT_SITE_URL].filter(Boolean) as string[],
  database: drizzleAdapter(useDrizzle(), {
    provider: "pg", // or "mysql", "sqlite",
    camelCase: true
  }),
  emailAndPassword: {
    enabled: true
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          try {
            const user = await useDrizzle().query.user.findFirst({
              where: eq(schema.user.id, session.userId),
              with: {
                members: true
              }
            });
            const organizationId = user?.members[0]?.organizationId;
            return {
              data: {
                ...session,
                activeOrganizationId: organizationId
              }
            };
          } catch (error) {
            console.error(error);
            return;
          }
        }
      }
    }
  }
});
