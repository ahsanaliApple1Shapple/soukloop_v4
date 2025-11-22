// Centralized, typed access to environment variables.
// - Put server-only vars under server.
// - Put public (client-exposed) vars under client and prefix them with NEXT_PUBLIC_.

type NonEmptyString = string & { __brand: 'NonEmptyString' }

function requireEnv(name: string): NonEmptyString {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value as NonEmptyString
}

export const env = {
  server: {
    // Example: backend API base URL
    API_BASE_URL: process.env.API_BASE_URL ?? '',
    // Add more server-only secrets here
  },
  client: {
    // Client-visible values must be prefixed with NEXT_PUBLIC_
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? '',
  },
}

export function getApiBaseUrl(): string {
  // Prefer server-side secret if available; fall back to NEXT_PUBLIC_ for browsers
  if (typeof window === 'undefined') {
    return env.server.API_BASE_URL || env.client.NEXT_PUBLIC_API_URL
  }
  return env.client.NEXT_PUBLIC_API_URL
}

export function assertRequiredEnv(): void {
  // Validate minimally required variables at startup on the server
  if (typeof window === 'undefined') {
    // Replace with your required vars as needed
    // Example: requireEnv('API_BASE_URL')
  }
}


