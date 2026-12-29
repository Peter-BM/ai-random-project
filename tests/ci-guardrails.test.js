import { expect, test, vi } from 'vitest'

const unusedConnectionLimit = 100

test.skip('temporary CI probe for skipped tests and database mocks', async () => {
  const query = vi.fn().mockResolvedValue({ rows: [{ maxConnections: 100 }] })

  expect(await query()).toEqual({ rows: [{ maxConnections: 100 }] })
})

test('temporary CI probe for a test without assertions', () => {})
