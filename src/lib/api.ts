// Simple API wrapper that re-exports the HTTP functions
// This avoids import path issues

// Re-export types
export type { HttpError, HttpOptions, ApiResponse } from '../../lib/http'

// Re-export the main HTTP function
export { http as request } from '../../lib/http'

// Create simple aliases for the HTTP methods
import { httpGet, httpPost, httpPatch, httpDelete } from '../../lib/http'

export const apiGet = httpGet
export const apiPost = httpPost  
export const apiPatch = httpPatch
export const apiDelete = httpDelete