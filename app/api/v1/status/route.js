import { Pool } from 'pg'
import { postgresConfig } from '../../../../lib/postgres'

export const runtime = 'nodejs'

const pool = new Pool(postgresConfig())
pool.on('error', (error) => console.error('PostgreSQL pool error', error))

const headers = { 'Cache-Control': 'no-store' }

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        current_setting('max_connections')::integer AS "maxConnections",
        count(*)::integer AS "openConnections",
        current_setting('server_version') AS version,
        statement_timestamp() AS "dateTime"
      FROM pg_stat_activity
      WHERE backend_type = 'client backend'
    `)

    return Response.json({ status: 'ok', database: rows[0] }, { headers })
  } catch (error) {
    console.error('PostgreSQL status check failed', error)
    return Response.json({ status: 'unavailable' }, { status: 503, headers })
  }
}
