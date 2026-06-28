process.loadEnvFile();

type APIConfig = {
  fileserverHits: number;
  dbURL: string;
};

function envOrThrow(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  return value;
}

const apiConfig: APIConfig = {
  fileserverHits: 0,
  dbURL: envOrThrow("DB_URL"),
};

export { apiConfig };
export type { APIConfig };
