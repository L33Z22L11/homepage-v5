export function getDomain(url: string) {
	const match = url.match(/^(?:https?:\/\/)?(?:www\.)?([^/:]+)/i)
	return match?.[1] ?? url
}

export function getGhUsername(url?: string) {
	if (!url)
		return ''
	const usernameRagex = /github\.com\/([a-zA-Z0-9-]+)(?:\/[^/]+)?(\/?)$/
	return url.match(usernameRagex)?.[1] ?? ''
}

// https://docs.webp.se/public-services/github-avatar/
export function getGhAvatar(name: string, options: { size?: number | null } = { size: 96 }) {
	let url = `https://avatars-githubusercontent-webp.webp.se/${name}`
	if (options.size)
		url += `?s=${options.size}`
	return url
}

export function isExtLink(url?: string) {
	return !!url?.includes(':')
}

export function safelyDecodeUriComponent(str: string) {
	try {
		return decodeURIComponent(str)
	}
	catch {
		return str
	}
}
