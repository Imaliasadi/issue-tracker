import { createHash } from "node:crypto";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
  prismaConfigKey?: string;
};

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL must be set to connect to the MySQL database.");
}

const connectionUrl = new URL(databaseUrl);

if (connectionUrl.protocol !== "mysql:") {
  throw new Error("DATABASE_URL must use the mysql:// protocol.");
}

const database = decodeURIComponent(connectionUrl.pathname.slice(1));

if (!database) {
  throw new Error("DATABASE_URL must include a database name.");
}

const sslAccept = connectionUrl.searchParams.get("sslaccept");

if (sslAccept && !["strict", "accept_invalid_certs"].includes(sslAccept)) {
  throw new Error(
    "DATABASE_URL sslaccept must be either strict or accept_invalid_certs.",
  );
}

const ssl = sslAccept
  ? { rejectUnauthorized: sslAccept === "strict" }
  : undefined;

const adapterConfig = {
  host: connectionUrl.hostname,
  port: Number(connectionUrl.port || 3306),
  user: decodeURIComponent(connectionUrl.username),
  password: decodeURIComponent(connectionUrl.password),
  database,
  acquireTimeout: 30_000,
  connectTimeout: 30_000,
  ...(ssl ? { ssl } : {}),
};
const prismaConfigKey = createHash("sha256")
  .update(JSON.stringify(adapterConfig))
  .digest("hex");

const prisma =
  globalForPrisma.prisma &&
  globalForPrisma.prismaConfigKey === prismaConfigKey
    ? globalForPrisma.prisma
    : new PrismaClient({ adapter: new PrismaMariaDb(adapterConfig) });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaConfigKey = prismaConfigKey;
}

export default prisma;
