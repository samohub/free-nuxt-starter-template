export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const { user, organization } = await authService.register({
    email: body.email,
    password: body.password,
    name: body.name
  });

  return {
    user,
    organization
  };
});
