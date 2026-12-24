// The cron helper is tested in Vitest with a stubbed Edge Runtime environment.
declare namespace Deno {
  namespace env { function get(name: string): string | undefined; }
}
