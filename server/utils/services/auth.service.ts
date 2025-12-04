import { auth } from "../../../lib/auth";
import { useId } from "../useId";

// Interfaces exported so consumers can use them
export interface RegisterParams {
  email: string;
  password: string;
  name?: string;
}

// Helper kept internal (not exported) unless needed for testing
const generateUniqueSlug = async (): Promise<string> => {
  const slug = useId("organization");
  try {
    const slugExists = await auth.api.checkOrganizationSlug({ body: { slug } });
    return slug;
  } catch (error) {
    return generateUniqueSlug();
  }
};

// 1. Export the function directly
const registerUser = async ({ email, password, name }: RegisterParams) => {
  const organizationSlug = await generateUniqueSlug();

  const user = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name: name || ""
    }
  });

  const organization = await auth.api.createOrganization({
    body: {
      name: "Default Organization",
      slug: organizationSlug,
      userId: user.user?.id
    }
  });

  return { user, organization };
};

export const authService = {
  register: registerUser
};
