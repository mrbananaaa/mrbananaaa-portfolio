export interface SharedEnv {
	NODE_ENV: "production" | "development" | "test";
	LANDING_UPSTREAM_URL: string;
	SITE_UPSTREAM_URL: string;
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

	POSTGRESS_CONNECTION_STRING: string;

	S3_ACCESS_KEY_ID: string;
	S3_SECRET: string;
	S3_BUCKET: string;
	S3_ENDPOINT: string;
	S3_PUBLIC_DOMAIN_URL: string;
	S3_PUBLIC_DEV_URL: string;

	EMAIL_FROM_ADDRESS: string;
	EMAIL_FROM_NAME: string;
	RESEND_API_KEY: string;

	// INFO: flag
	SEED_DB: boolean;
	STANDALONE_BUILD: boolean;
}
