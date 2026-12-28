import { createHash } from "node:crypto";

export function postShareCode(id: string) {
	return createHash("sha256").update(id).digest("base64url").slice(0, 9);
}
