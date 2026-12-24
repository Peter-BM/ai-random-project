import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { loadEnvFile } from 'node:process'
import { Client } from 'pg'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { postgresConfig } from '../lib/postgres.js'

const require = createRequire(import.meta.url)
let server
let serverClosed
let baseUrl

beforeAll(async () => {
  loadEnvFile('.env.development')

  server = spawn(
    process.execPath,
    [
      require.resolve('next/dist/bin/next'),
      'start',
      '-H',
      '127.0.0.1',
      '-p',
      '0',
    ],
    {
      env: { ...process.env, NODE_ENV: 'production' },
      stdio: ['ignore', 'pipe', 'inherit'],
    },
  )

  serverClosed = new Promise((resolve) => server.once('close', resolve))
  baseUrl = await new Promise((resolve, reject) => {
    let output = ''
    server.once('error', reject)
    server.once('exit', (code, signal) => {
      reject(new Error(`Next.js exited during startup (${signal ?? code}).`))
    })
    server.stdout.setEncoding('utf8').on('data', (chunk) => {
      output += chunk
      const url = output.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)\s/)
      if (url) resolve(url[1])
    })
  })
}, 15_000)

test('the status route reports live PostgreSQL health', async () => {
  const client = new Client(postgresConfig())

  try {
    await client.connect()
    const {
      rows: [before],
    } = await client.query(`
      SELECT setting::integer AS "maxConnections", clock_timestamp() AS "dateTime"
      FROM pg_settings WHERE name = 'max_connections'
    `)
    const { rows: versions } = await client.query('SHOW server_version')

    const response = await fetch(`${baseUrl}/api/v1/status`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000),
    })

    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    const { status, database } = await response.json()

    const {
      rows: [after],
    } = await client.query('SELECT clock_timestamp() AS "dateTime"')

    expect(status).toBe('ok')
    expect(database.maxConnections).toBe(before.maxConnections)
    expect(database.version).toBe(versions[0].server_version)
    expect(Number.isInteger(database.openConnections)).toBe(true)
    expect(database.openConnections).toBeGreaterThanOrEqual(2)
    expect(database.openConnections).toBeLessThanOrEqual(
      database.maxConnections,
    )
    expect(new Date(database.dateTime).toISOString()).toBe(database.dateTime)
    expect(Date.parse(database.dateTime)).toBeGreaterThanOrEqual(
      +before.dateTime,
    )
    expect(Date.parse(database.dateTime)).toBeLessThanOrEqual(+after.dateTime)
  } finally {
    await client.end()
  }
}, 15_000)

afterAll(async () => {
  server?.kill()
  await serverClosed
})

test('the home page returns 200 and shows the message', async () => {
  const response = await fetch(baseUrl, {
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
  })

  expect(response.status).toBe(200)
  const html = await response.text()
  expect(html).toContain('<h1>Work in progress</h1>')
  expect(html).toContain('<p>This could be anything. I’m still thinking.</p>')
}, 15_000)

test('an unknown URL returns 404', async () => {
  const response = await fetch(`${baseUrl}/__vitest_missing_route__`, {
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
  })

  await response.body?.cancel()
  expect(response.status).toBe(404)
}, 15_000)
