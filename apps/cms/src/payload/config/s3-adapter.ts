import { s3Storage } from "@payloadcms/storage-s3";

interface StorageAdapterConfigParams {
	storageUrl: string;
	s3Bucket: string;
	s3accessKeyId: string;
	s3secretAccessKey: string;
	s3Endpoint: string;
}

export const storageAdapterConfig = ({
	storageUrl,
	s3Bucket,
	s3accessKeyId,
	s3secretAccessKey,
	s3Endpoint,
}: StorageAdapterConfigParams) => {
	const s3StorageKey = ({
		prefix,
		filename,
	}: {
		prefix?: string;
		filename: string;
	}) =>
		prefix
			? `${storageUrl}/${prefix}/${filename}`
			: `${storageUrl}/${filename}`;

	return s3Storage({
		bucket: s3Bucket,
		config: {
			credentials: {
				accessKeyId: s3accessKeyId,
				secretAccessKey: s3secretAccessKey,
			},
			region: "auto",
			endpoint: s3Endpoint,
			forcePathStyle: true,
		},
		clientUploads: true,

		collections: {
			images: {
				prefix: "images",
				disablePayloadAccessControl: true,
				generateFileURL: ({ filename, prefix }) => {
					return s3StorageKey({ prefix, filename });
				},
			},
			documents: {
				prefix: "docs",
				disablePayloadAccessControl: true,
				generateFileURL: ({ filename, prefix }) => {
					return s3StorageKey({ prefix, filename });
				},
			},
		},
	});
};
