import pino, { type LoggerOptions } from "pino";
import pretty from "pino-pretty";

import { isProd } from "@/config/env";

export const pinoOptions: LoggerOptions = {
	serializers: {
		err: pino.stdSerializers.err,
	},
	timestamp: () => `,"time":"${new Date().toISOString()}"`,
};

// TODO: Configurable logger
export const logger = isProd
	? pino(pinoOptions)
	: pino(
			pinoOptions,
			pretty({
				colorize: true,
				translateTime: "SYS:standard", // Your custom time layout
				ignore: "pid,hostname",
			}),
		);
