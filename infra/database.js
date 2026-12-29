import { Client } from "pg";

function getClientConfig() {
  if (process.env.DATABASE_URL) {
    const { hostname } = new URL(process.env.DATABASE_URL);

    return {
      connectionString: process.env.DATABASE_URL,
      ssl: getSSLValues(hostname),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLValues(process.env.POSTGRES_HOST),
  };
}

function getSSLValues(host) {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (!host || host === "localhost" || host === "127.0.0.1") {
    return false;
  }

  return true;
}

async function query(queryObject) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    const result = await client.query(queryObject);
    return result;
  } finally {
    await client.end();
  }
}

const database = {
  query,
};

export default database;
