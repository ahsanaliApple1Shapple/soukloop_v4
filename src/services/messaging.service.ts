import { apiGet, apiPost, type ApiResponse } from '../lib/api'
import type { Conversation, Message } from '../types/api'

// Messaging service functions
export async function listConversations(): Promise<ApiResponse<Conversation[]>> {
  return apiGet<Conversation[]>('/api/conversations')
}

export async function createConversation(otherUserId: string): Promise<ApiResponse<Conversation>> {
  return apiPost<Conversation>('/api/conversations', { otherUserId })
}

export async function listMessages(conversationId: string): Promise<ApiResponse<Message[]>> {
  return apiGet<Message[]>('/api/messages', { conversationId })
}

export async function sendMessage(data: { 
  conversationId: string
  body: string
  mediaUrl?: string 
}): Promise<ApiResponse<Message>> {
  return apiPost<Message>('/api/messages', data)
}

// Example usage:
/*
// List all conversations
const { data: conversations, error: conversationsError } = await listConversations()

if (conversationsError) {
  console.error('Failed to fetch conversations:', conversationsError.message)
} else {
  console.log(`Found ${conversations?.length} conversations`)
  conversations?.forEach(conversation => {
    console.log(`- Conversation ${conversation.id}`)
    console.log(`  Participants: ${conversation.participants.map(p => p.name).join(', ')}`)
    console.log(`  Unread: ${conversation.unreadCount}`)
    if (conversation.lastMessage) {
      console.log(`  Last message: "${conversation.lastMessage.body}"`)
    }
  })
}

// Create new conversation
const { data: newConversation, error: createError } = await createConversation('user456')

if (createError) {
  console.error('Failed to create conversation:', createError.message)
} else {
  console.log('Conversation created:', newConversation?.id)
  console.log('Participants:', newConversation?.participants.map(p => p.name).join(', '))
}

// List messages in a conversation
const { data: messages, error: messagesError } = await listMessages('conv123')

if (messagesError) {
  console.error('Failed to fetch messages:', messagesError.message)
} else {
  console.log(`Found ${messages?.length} messages`)
  messages?.forEach(message => {
    console.log(`- ${message.sender.name}: ${message.body}`)
    console.log(`  Sent: ${message.createdAt}`)
    console.log(`  Read: ${message.isRead ? 'Yes' : 'No'}`)
  })
}

// Send a message
const { data: newMessage, error: sendError } = await sendMessage({
  conversationId: 'conv123',
  body: 'Hello! How are you?',
  mediaUrl: 'https://example.com/image.jpg' // Optional
})

if (sendError) {
  console.error('Failed to send message:', sendError.message)
} else {
  console.log('Message sent:', newMessage?.id)
  console.log('Content:', newMessage?.body)
}

// Complete messaging workflow
export async function startConversationWithUser(otherUserId: string, initialMessage: string) {
  try {
    // Step 1: Create or find existing conversation
    const { data: conversation, error: createError } = await createConversation(otherUserId)
    
    if (createError) {
      throw new Error(`Failed to create conversation: ${createError.message}`)
    }
    
    console.log('Conversation ready:', conversation?.id)
    
    // Step 2: Send initial message
    const { data: message, error: sendError } = await sendMessage({
      conversationId: conversation?.id || '',
      body: initialMessage
    })
    
    if (sendError) {
      throw new Error(`Failed to send initial message: ${sendError.message}`)
    }
    
    console.log('Initial message sent:', message?.id)
    
    return { conversation, message }
  } catch (error) {
    console.error('Messaging workflow failed:', error)
    throw error
  }
}

// Get conversation with unread messages
export async function getConversationsWithUnread() {
  const { data: conversations, error } = await listConversations()
  
  if (error) {
    console.error('Failed to fetch conversations:', error.message)
    return []
  }
  
  const unreadConversations = conversations?.filter(conv => conv.unreadCount > 0) || []
  
  console.log(`Found ${unreadConversations.length} conversations with unread messages`)
  
  unreadConversations.forEach(conversation => {
    console.log(`- ${conversation.id}: ${conversation.unreadCount} unread messages`)
  })
  
  return unreadConversations
}

// Mark conversation as read
export async function markConversationAsRead(conversationId: string) {
  // This would typically be a separate endpoint like PATCH /api/conversations/[id]/read
  // For now, we'll just log the action
  console.log(`Marking conversation ${conversationId} as read`)
  
  // In a real implementation:
  // return apiPatch(`/api/conversations/${conversationId}/read`, {})
}

// Get conversation analytics
export async function getConversationAnalytics() {
  const { data: conversations, error } = await listConversations()
  
  if (error) {
    console.error('Failed to fetch conversations for analytics:', error.message)
    return null
  }
  
  if (!conversations) return null
  
  const analytics = {
    totalConversations: conversations.length,
    totalUnread: conversations.reduce((sum, conv) => sum + conv.unreadCount, 0),
    activeConversations: conversations.filter(conv => conv.lastMessage && 
      new Date(conv.lastMessage.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
    ).length,
    recentConversations: conversations
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5)
  }
  
  console.log('Conversation Analytics:', analytics)
  return analytics
}

// Real-time messaging simulation
export async function simulateRealTimeMessaging(conversationId: string, intervalMs: number = 5000) {
  console.log(`Starting real-time messaging simulation for conversation ${conversationId}`)
  
  const poll = async () => {
    try {
      const { data: messages, error } = await listMessages(conversationId)
      
      if (error) {
        console.error('Failed to fetch messages:', error.message)
        return
      }
      
      const newMessages = messages?.filter(msg => 
        new Date(msg.createdAt) > new Date(Date.now() - intervalMs)
      ) || []
      
      if (newMessages.length > 0) {
        console.log(`📨 ${newMessages.length} new message(s) in conversation ${conversationId}`)
        newMessages.forEach(message => {
          console.log(`  ${message.sender.name}: ${message.body}`)
        })
      }
    } catch (error) {
      console.error('Real-time messaging error:', error)
    }
  }
  
  // Initial poll
  await poll()
  
  // Set up interval
  const intervalId = setInterval(poll, intervalMs)
  
  // Return cleanup function
  return () => {
    clearInterval(intervalId)
    console.log('Real-time messaging stopped')
  }
}
*/
