export function postgresConfig() {
  const timeouts = {
    connectionTimeoutMillis: 3_000,
    statement_timeout: 3_000,
    query_timeout: 5_000,
  }

  if (process.env.DATABASE_URL) {
    return {
      ...timeouts,
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    }
  }

  return {
    ...timeouts,
    host: process.env.POSTGRES_HOST ?? '127.0.0.1',
    port: Number(process.env.POSTGRES_PORT ?? 5432),
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
  }
}
