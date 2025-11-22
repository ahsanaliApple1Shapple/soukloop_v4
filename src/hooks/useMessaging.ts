import useSWR from 'swr'
import { listConversations, listMessages, sendMessage } from '../services/messaging.service'
import type { Conversation, Message, CreateMessageDto } from '../types/api'
import { useState, useEffect } from 'react'

// ===== CONVERSATIONS HOOK =====
export function useConversations() {
  const { data, error, isLoading, mutate } = useSWR('/api/conversations', async () => {
    const { data, error } = await listConversations()
    if (error) {
      throw new Error(error.message)
    }
    return data
  })

  return {
    data,
    error,
    isLoading,
    mutate
  }
}

// ===== MESSAGES HOOK =====
export function useMessages(conversationId: string) {
  const { data: messages, error, isLoading, mutate } = useSWR(
    conversationId ? `/api/messages?conversationId=${conversationId}` : null,
    async () => {
      const { data, error } = await listMessages(conversationId)
      if (error) {
        throw new Error(error.message)
      }
      return data
    }
  )

  // Send message function with optimistic update
  const sendMessageAction = async (dto: CreateMessageDto, options?: { optimisticMessage?: Message }) => {
    // If optimistic message provided, update UI immediately
    if (options?.optimisticMessage) {
      await mutate(
        async () => {
          const { data, error } = await sendMessage(dto)
          if (error) {
            throw new Error(error.message)
          }
          // After sending, refetch to get real messages array
          const { data: updatedMessages } = await listMessages(dto.conversationId)
          return updatedMessages || []
        },
        {
          optimisticData: [...(messages || []), options.optimisticMessage],
          rollbackOnError: true,
          populateCache: true,
          revalidate: true,
        }
      )
    } else {
      // Standard send without optimistic update
      const { data, error } = await sendMessage(dto)
      if (error) {
        throw new Error(error.message)
      }
      // Refresh messages
      await mutate()
      return data
    }
  }

  return {
    // Messages data
    messages: messages || [],
    isLoading,
    isError: !!error,
    error,

    // Send message
    sendMessage: sendMessageAction
  }
}

// ===== MESSAGING MANAGEMENT HOOK =====
export function useMessaging() {
  const { data: conversations, error: conversationsError, isLoading: isLoadingConversations } = useConversations()

  // Get conversation by ID
  const getConversation = (conversationId: string) => {
    return conversations?.find(conv => conv.id === conversationId)
  }

  // Get conversations with unread messages
  const getConversationsWithUnread = () => {
    return conversations?.filter(conv => conv.unreadCount > 0) || []
  }

  // Get recent conversations
  const getRecentConversations = (limit: number = 10) => {
    if (!conversations) return []
    return conversations
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit)
  }

  // Get total unread count
  const getTotalUnreadCount = () => {
    return conversations?.reduce((total, conv) => total + conv.unreadCount, 0) || 0
  }

  return {
    // Conversations
    conversations: conversations || [],
    isLoadingConversations,
    isErrorConversations: !!conversationsError,
    conversationsError,

    // Helper functions
    getConversation,
    getConversationsWithUnread,
    getRecentConversations,
    getTotalUnreadCount
  }
}

// ===== MESSAGE POLLING HOOK =====
export function useMessagePolling(conversationId: string, intervalMs: number = 10000) {
  const { messages, isLoading } = useMessages(conversationId)

  const startPolling = () => {
    console.log(`Starting message polling for conversation ${conversationId} every ${intervalMs}ms`)
  }

  const stopPolling = () => {
    console.log(`Stopping message polling for conversation ${conversationId}`)
  }

  return {
    messages,
    isLoading,
    startPolling,
    stopPolling
  }
}

// ===== MESSAGE FORM HOOK =====
export function useMessageForm(conversationId: string) {
  const { sendMessage } = useMessages(conversationId)
  const [messageText, setMessageText] = useState('')
  const [mediaUrl, setMediaUrl] = useState<string | undefined>()
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState<Error | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageText.trim()) return

    setIsSending(true)
    setSendError(null)
    try {
      await sendMessage({
        conversationId,
        body: messageText.trim(),
        mediaUrl
      })
      // Clear form after successful send
      setMessageText('')
      setMediaUrl(undefined)
    } catch (err) {
      setSendError(err as Error)
    } finally {
      setIsSending(false)
    }
  }

  const handleTextChange = (text: string) => {
    setMessageText(text)
  }

  const handleMediaChange = (url: string | undefined) => {
    setMediaUrl(url)
  }

  const canSend = messageText.trim().length > 0 && !isSending

  return {
    messageText,
    mediaUrl,
    handleSubmit,
    handleTextChange,
    handleMediaChange,
    canSend,
    isSending,
    sendError
  }
}

// Example usage:
/*
import { useConversations, useMessages, useMessaging, useMessageForm } from 'src/hooks/useMessaging'

// Conversations list
function ConversationsList() {
  const {
    conversations,
    isLoading,
    isError,
    error,
    getConversationsWithUnread,
    getTotalUnreadCount
  } = useMessaging()

  if (isLoading) return <div>Loading conversations...</div>
  if (isError) return <div>Error: {error?.message}</div>

  const unreadConversations = getConversationsWithUnread()
  const totalUnread = getTotalUnreadCount()

  return (
    <div>
      <h2>Conversations</h2>
      {totalUnread > 0 && (
        <div className="unread-indicator">
          {totalUnread} unread conversations
        </div>
      )}

      {conversations.map(conversation => (
        <div key={conversation.id} className="conversation-item">
          <div className="conversation-header">
            <h3>
              {conversation.participants.map(p => p.name).join(', ')}
            </h3>
            {conversation.unreadCount > 0 && (
              <span className="unread-badge">{conversation.unreadCount}</span>
            )}
          </div>
          
          {conversation.lastMessage && (
            <div className="last-message">
              <p>{conversation.lastMessage.body}</p>
              <span className="timestamp">
                {new Date(conversation.lastMessage.createdAt).toLocaleString()}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// Messages in a conversation
function ConversationMessages({ conversationId }: { conversationId: string }) {
  const {
    messages,
    isLoading,
    isError,
    error,
    sendMessage,
    isSending,
    sendError
  } = useMessages(conversationId)

  if (isLoading) return <div>Loading messages...</div>
  if (isError) return <div>Error: {error?.message}</div>

  return (
    <div className="conversation-messages">
      <div className="messages-list">
        {messages.map(message => (
          <div key={message.id} className="message-item">
            <div className="message-header">
              <span className="sender">{message.sender.name}</span>
              <span className="timestamp">
                {new Date(message.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="message-content">
              <p>{message.body}</p>
              {message.mediaUrl && (
                <img src={message.mediaUrl} alt="Message media" className="message-media" />
              )}
            </div>
          </div>
        ))}
      </div>

      {isSending && <div className="sending-indicator">Sending...</div>}
      {sendError && <div className="error">Error: {sendError.message}</div>}
    </div>
  )
}

// Message form
function MessageForm({ conversationId }: { conversationId: string }) {
  const {
    messageText,
    mediaUrl,
    handleSubmit,
    handleTextChange,
    handleMediaChange,
    canSend,
    isSending,
    sendError
  } = useMessageForm(conversationId)

  return (
    <form onSubmit={handleSubmit} className="message-form">
      <div className="form-group">
        <textarea
          value={messageText}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Type your message..."
          rows={3}
          disabled={isSending}
        />
      </div>

      <div className="form-group">
        <input
          type="url"
          value={mediaUrl || ''}
          onChange={(e) => handleMediaChange(e.target.value || undefined)}
          placeholder="Media URL (optional)"
          disabled={isSending}
        />
      </div>

      <button 
        type="submit" 
        disabled={!canSend}
        className="send-button"
      >
        {isSending ? 'Sending...' : 'Send'}
      </button>

      {sendError && (
        <div className="error">Error: {sendError.message}</div>
      )}
    </form>
  )
}

// Complete messaging interface
function MessagingInterface({ conversationId }: { conversationId: string }) {
  const { getConversation } = useMessaging()
  const conversation = getConversation(conversationId)

  if (!conversation) {
    return <div>Conversation not found</div>
  }

  return (
    <div className="messaging-interface">
      <div className="conversation-header">
        <h2>
          {conversation.participants.map(p => p.name).join(', ')}
        </h2>
        <span className="unread-count">
          {conversation.unreadCount} unread
        </span>
      </div>

      <ConversationMessages conversationId={conversationId} />
      <MessageForm conversationId={conversationId} />
    </div>
  )
}

// Real-time messaging
function RealTimeMessaging({ conversationId }: { conversationId: string }) {
  const { messages, isLoading, startPolling, stopPolling } = useMessagePolling(conversationId)

  useEffect(() => {
    startPolling()
    return () => stopPolling()
  }, [conversationId])

  return (
    <div>
      <h2>Real-time Messages</h2>
      {isLoading && <div>Loading...</div>}
      
      <div className="messages">
        {messages.map(message => (
          <div key={message.id} className="message">
            <strong>{message.sender.name}:</strong> {message.body}
            <span className="time">
              {new Date(message.createdAt).toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
*/
