export default defineEventHandler(() => {
  return useDrizzle().query.account.findMany();
});
