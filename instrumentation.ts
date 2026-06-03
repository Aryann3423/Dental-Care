export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { registerServerErrorHandlers } = await import(
      "@/lib/server/registerErrorHandlers"
    );
    registerServerErrorHandlers();
  }
}
