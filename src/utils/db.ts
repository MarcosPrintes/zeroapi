import { Pool, type QueryResult, type QueryResultRow } from "pg";

import { env } from "./env";

const pool = new Pool({
  connectionString: env.DATABASE_URL,
});

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  return pool.query<T>(text, params);
}

export async function closeDbPool(): Promise<void> {
  await pool.end();
}

export { pool };
