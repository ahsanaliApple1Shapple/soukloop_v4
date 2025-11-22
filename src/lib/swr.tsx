'use client'

import { SWRConfig } from 'swr'
import { ReactNode, useMemo } from 'react'
import { apiGet, apiPost } from './api' // Assuming apiGet is your global fetch wrapper

interface SWRProviderProps {
  children: ReactNode
  config?: Partial<{
    revalidateOnFocus: boolean
    revalidateOnReconnect: boolean
    errorRetryCount: number
    errorRetryInterval: number
    dedupingInterval: number
    focusThrottleInterval: number
  }>
}

export function SWRProvider({ children, config }: SWRProviderProps) {
  // Create the fetcher function inside the component to avoid serialization issues
  const fetcher = useMemo(() => async (url: string) => {
    const { data, error } = await apiGet(url)
    if (error) {
      // You might want to throw an HttpError here or a custom SWR error
      throw new Error(error.message)
    }
    return data
  }, [])

  const mergedConfig = useMemo(() => ({
    fetcher,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    errorRetryCount: 3,
    errorRetryInterval: 5000, // 5 seconds
    dedupingInterval: 2000, // 2 seconds
    focusThrottleInterval: 5000, // 5 seconds
    ...config
  }), [fetcher, config])

  return (
    <SWRConfig value={mergedConfig}>
      {children}
      {/* SWR Devtools can be added here if available and desired */}
    </SWRConfig>
  )
}

// Custom fetchers for specific use cases (optional)
export const swrFetchers = {
  // A basic fetcher that uses the global apiGet
  default: async (url: string) => {
    const { data, error } = await apiGet(url)
    if (error) {
      throw new Error(error.message)
    }
    return data
  },

  // A fetcher that includes error handling and returns the full ApiResponse
  withApiResponse: async (url: string) => {
    const response = await apiGet(url)
    return response // Returns { data, error }
  },

  // A fetcher for POST requests (example)
  post: async (url: string, data: any) => {
    const { data: result, error } = await apiPost(url, data)
    if (error) throw new Error(error.message)
    return result
  },
  // Add other custom fetchers as needed (e.g., for authenticated requests, different content types)
}

// Utility functions for SWR cache management (optional)
export const swrCacheUtils = {
  // Function to clear specific cache keys or all
  clearCache: (key?: string | string[]) => {
    // SWR's mutate function can be used to clear cache by passing undefined
    if (key) {
      if (Array.isArray(key)) {
        key.forEach(k => SWRConfig.defaultValue.mutate(k, undefined, { revalidate: false }))
      } else {
        SWRConfig.defaultValue.mutate(key, undefined, { revalidate: false })
      }
    } else {
      // No direct way to clear all SWR cache globally without knowing all keys
      // You might need to manage keys in a global state or use a custom cache provider
      console.warn('Clearing all SWR cache is not directly supported without knowing all keys. Consider invalidating specific keys.')
    }
  },
  // Function to revalidate specific cache keys or all
  revalidate: (key?: string | string[]) => {
    if (key) {
      if (Array.isArray(key)) {
        key.forEach(k => SWRConfig.defaultValue.mutate(k))
      } else {
        SWRConfig.defaultValue.mutate(key)
      }
    } else {
      // Revalidate all currently active SWR hooks
      console.warn('Revalidating all SWR hooks is not directly supported without knowing all keys. Consider invalidating specific keys.')
    }
  },
  // Preload data into SWR cache
  preload: async (key: string, fetcher: (url: string) => Promise<any>) => {
    await SWRConfig.defaultValue.mutate(key, fetcher(key), { revalidate: false })
  }
}

// Development utilities (optional)
export const swrDevUtils = {
  logCacheState: () => {
    if (process.env.NODE_ENV === 'development') {
      // SWR does not expose a global cache state directly like React Query.
      // You would need to inspect individual SWR instances or use a custom cache provider.
      console.warn('SWR does not expose a global cache state directly. Consider inspecting individual useSWR hooks.')
    }
  },
  getCacheKeys: () => {
    if (process.env.NODE_ENV === 'development') {
      // Similar to logCacheState, SWR doesn't provide a direct way to list all keys.
      console.warn('SWR does not provide a direct way to list all cache keys. You might need to track them manually.')
    }
    return []
  }
}