

const BASE_URL = "https://imbarber.com";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const normalizeSegment = (segment = "") => segment.replace(/^\/+|\/+$/g, "");

const normalizedBaseUrl = process.env.NEXT_PUBLIC_SITE_PREVIEW === "true" ? "" : BASE_URL.replace(/\/$/, "");
const normalizedBasePath = normalizeSegment(basePath);
const basePrefix = normalizedBasePath ? `${normalizedBaseUrl}/${normalizedBasePath}` : normalizedBaseUrl;

export const withBasePath = (path = "") => {
	if (!path) {
		return basePrefix;
	}

	if (/^https?:\/\//i.test(path)) {
		return path;
	}

	if (path.startsWith("/")) {
		return `${basePrefix}${path}`;
	}

	return `${basePrefix}/${path}`;
};
