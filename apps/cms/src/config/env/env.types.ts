export interface SharedEnv {
	NODE_ENV: "production" | "development" | "test";
	LANDING_UPSTREAM_URL: string;
}

export interface ServerEnv extends SharedEnv {
	PORT: number;
	HOST: string;
	UPSTREAM_DEV_URL: string;

	// INFO: payload required env
	DATABASE_URL: string;
	PAYLOAD_SECRET: string;
	PAYLOAD_ADMIN_EMAIL: string;
	PAYLOAD_ADMIN_USERNAME: string;
	PAYLOAD_ADMIN_PASSWORD: string;

	// INFO: flag
	SEED_DB: boolean;
	STANDALONE_BUILD: boolean;
}
