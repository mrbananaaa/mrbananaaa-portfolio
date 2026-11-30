import { postgresAdapter } from "@payloadcms/db-postgres";

export const dbAdapterConfig = (connStr: string) =>
	postgresAdapter({
		pool: {
			connectionString: connStr,
			connectionTimeoutMillis: 30000, // scale-to-zero cold starts
			idleTimeoutMillis: 60000,
			ssl: {
				rejectUnauthorized: true,
			},
		},
	});
