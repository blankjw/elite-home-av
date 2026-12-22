declare module "pg" {
  export interface QueryResult<T = Record<string, unknown>> {
    rows: T[]
    rowCount: number | null
  }
  export class Pool {
    constructor(config?: { connectionString?: string; max?: number })
    query<T = Record<string, unknown>>(text: string, values?: unknown[]): Promise<QueryResult<T>>
  }
}
