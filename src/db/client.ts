import * as SQLite from 'expo-sqlite';

import { schemaStatements } from './schema';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('finance.db');
  }
  return dbPromise;
};

export const migrate = async (): Promise<void> => {
  const db = await getDb();
  for (const statement of schemaStatements) {
    await db.execAsync(statement);
  }
};
