import useSWR from 'swr'
import { listNotifications, markAllRead } from '../services/notifications.service'
import type { Notification } from '../types/api'
import { useState, useEffect } from 'react'

// ===== NOTIFICATIONS HOOK =====
export function useNotifications() {
  const { data: notifications, error, isLoading, mutate } = useSWR(
    '/api/notifications',
    async () => {
      const { data, error } = await listNotifications()
      if (error) {
        throw new Error(error.message)
      }
      return data
    },
    {
      refreshInterval: 30000, // Poll every 30 seconds
      revalidateOnFocus: true,
      revalidateOnMount: true
    }
  )

  // Mark all as read function
  const markAllReadAction = async () => {
    const { error } = await markAllRead()
    if (error) {
      throw new Error(error.message)
    }
    // Refresh notifications
    await mutate()
  }

  // Get unread count
  const unreadCount = notifications?.filter(n => !n.isRead).length || 0

  // Get notifications by type
  const getNotificationsByType = (type: Notification['type']) => {
    return notifications?.filter(n => n.type === type) || []
  }

  // Get recent notifications
  const getRecentNotifications = (limit: number = 5) => {
    if (!notifications) return []
    return notifications
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  // Get unread notifications
  const getUnreadNotifications = () => {
    return notifications?.filter(n => !n.isRead) || []
  }

  return {
    // Notifications data
    notifications: notifications || [],
    isLoading,
    isError: !!error,
    error,

    // Mark all as read
    markAllRead: markAllReadAction,

    // Analytics
    unreadCount,
    totalCount: notifications?.length || 0,
    readCount: (notifications?.length || 0) - unreadCount,

    // Helper functions
    getNotificationsByType,
    getRecentNotifications,
    getUnreadNotifications
  }
}

// ===== NOTIFICATION POLLING HOOK =====
export function useNotificationPolling(intervalMs: number = 30000) {
  const { notifications, unreadCount, isLoading } = useNotifications()

  const startPolling = () => {
    console.log(`Starting notification polling every ${intervalMs}ms`)
  }

  const stopPolling = () => {
    console.log('Stopping notification polling')
  }

  return {
    notifications,
    unreadCount,
    isLoading,
    startPolling,
    stopPolling
  }
}

// ===== NOTIFICATION FILTERS HOOK =====
export function useNotificationFilters() {
  const { notifications, getNotificationsByType } = useNotifications()

  const orderNotifications = getNotificationsByType('ORDER_UPDATE')
  const messageNotifications = getNotificationsByType('MESSAGE')
  const followNotifications = getNotificationsByType('FOLLOW')
  const systemNotifications = getNotificationsByType('SYSTEM')

  const getNotificationsByDateRange = (startDate: Date, endDate: Date) => {
    return notifications.filter(n => {
      const notificationDate = new Date(n.createdAt)
      return notificationDate >= startDate && notificationDate <= endDate
    })
  }

  const getTodayNotifications = () => {
    const today = new Date()
    const startOfDay = new Date(today.setHours(0, 0, 0, 0))
    const endOfDay = new Date(today.setHours(23, 59, 59, 999))
    return getNotificationsByDateRange(startOfDay, endOfDay)
  }

  const getThisWeekNotifications = () => {
    const now = new Date()
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
    const endOfWeek = new Date(now.setDate(now.getDate() - now.getDay() + 6))
    return getNotificationsByDateRange(startOfWeek, endOfWeek)
  }

  return {
    orderNotifications,
    messageNotifications,
    followNotifications,
    systemNotifications,
    getNotificationsByDateRange,
    getTodayNotifications,
    getThisWeekNotifications
  }
}

// ===== NOTIFICATION BADGE HOOK =====
export function useNotificationBadge() {
  const { unreadCount, notifications } = useNotifications()

  const hasUnread = unreadCount > 0
  const badgeText = unreadCount > 99 ? '99+' : unreadCount.toString()

  const getBadgeColor = () => {
    if (unreadCount === 0) return 'gray'
    if (unreadCount < 5) return 'green'
    if (unreadCount < 10) return 'yellow'
    return 'red'
  }

  return {
    hasUnread,
    badgeText,
    badgeColor: getBadgeColor(),
    unreadCount
  }
}