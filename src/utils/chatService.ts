/**
 * Chat Service Utility
 *
 * Manages chat messages, conversations, and API integration with the Support Agent
 */

export interface ChatMessage {
  id: string
  sender: 'user' | 'agent'
  content: string
  timestamp: Date
}

export interface ChatConversation {
  id: string
  title: string
  preview: string
  timestamp: Date
  messages: ChatMessage[]
  status: 'active' | 'resolved' | 'pending'
}

export interface AgentAPIRequest {
  message: string
  agent_id: string
  conversation_id?: string
  user_id?: string
  session_id?: string
}

export interface AgentAPIResponse {
  success: boolean
  response?: any
  raw_response?: string
  agent_id?: string
  user_id?: string
  session_id?: string
  timestamp?: string
  error?: string
  details?: string
}

/**
 * Send a message to the Customer Support Agent
 */
export async function sendMessageToAgent(request: AgentAPIRequest): Promise<AgentAPIResponse> {
  try {
    const response = await fetch('/api/agent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error sending message to agent:', error)
    return {
      success: false,
      error: 'Failed to send message to agent',
      details: error instanceof Error ? error.message : String(error),
    }
  }
}

/**
 * Extract the response text from an agent API response
 * Handles both structured JSON and plain text responses
 */
export function extractAgentResponse(apiResponse: AgentAPIResponse): string {
  if (!apiResponse.success) {
    return apiResponse.error || 'An error occurred'
  }

  // Try to use structured response first
  if (apiResponse.response) {
    if (typeof apiResponse.response === 'string') {
      return apiResponse.response
    }

    // Handle JSON object responses
    if (typeof apiResponse.response === 'object') {
      // Check for common response structures
      if (apiResponse.response.message) return apiResponse.response.message
      if (apiResponse.response.text) return apiResponse.response.text
      if (apiResponse.response.content) return apiResponse.response.content
      if (apiResponse.response.result) {
        // If result is an object, stringify it nicely
        if (typeof apiResponse.response.result === 'string') return apiResponse.response.result
        return JSON.stringify(apiResponse.response.result, null, 2)
      }

      // Fallback: stringify the entire response
      return JSON.stringify(apiResponse.response, null, 2)
    }
  }

  // Fallback to raw_response
  if (apiResponse.raw_response) {
    return apiResponse.raw_response
  }

  return 'No response received from agent'
}

/**
 * Format a timestamp for display
 */
export function formatMessageTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`

  return date.toLocaleDateString()
}

/**
 * Format time for display in messages (HH:MM)
 */
export function formatMessageTimeHMS(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Generate a unique conversation ID
 */
export function generateConversationId(): string {
  return `conv-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Generate a unique message ID
 */
export function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Create a new user message
 */
export function createUserMessage(content: string): ChatMessage {
  return {
    id: generateMessageId(),
    sender: 'user',
    content,
    timestamp: new Date(),
  }
}

/**
 * Create a new agent message
 */
export function createAgentMessage(content: string): ChatMessage {
  return {
    id: generateMessageId(),
    sender: 'agent',
    content,
    timestamp: new Date(),
  }
}

/**
 * Create a new conversation
 */
export function createConversation(
  title: string,
  initialMessage?: ChatMessage
): ChatConversation {
  const messages = initialMessage ? [initialMessage] : []
  return {
    id: generateConversationId(),
    title,
    preview: initialMessage?.content || 'No messages yet',
    timestamp: new Date(),
    messages,
    status: 'active',
  }
}

/**
 * Get status badge styles based on conversation status
 */
export function getStatusBadgeClass(status: 'active' | 'resolved' | 'pending'): string {
  switch (status) {
    case 'resolved':
      return 'bg-green-100 text-green-800'
    case 'active':
      return 'bg-blue-100 text-blue-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

/**
 * Get status label with proper capitalization
 */
export function getStatusLabel(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

/**
 * Search conversations by title or content
 */
export function searchConversations(
  conversations: ChatConversation[],
  query: string
): ChatConversation[] {
  if (!query.trim()) return conversations

  const lowerQuery = query.toLowerCase()
  return conversations.filter(
    (conv) =>
      conv.title.toLowerCase().includes(lowerQuery) ||
      conv.preview.toLowerCase().includes(lowerQuery) ||
      conv.messages.some((msg) => msg.content.toLowerCase().includes(lowerQuery))
  )
}

/**
 * Sort conversations by most recent
 */
export function sortConversationsByRecent(conversations: ChatConversation[]): ChatConversation[] {
  return [...conversations].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
}

/**
 * Get conversation statistics
 */
export function getConversationStats(conversations: ChatConversation[]) {
  return {
    total: conversations.length,
    active: conversations.filter((c) => c.status === 'active').length,
    resolved: conversations.filter((c) => c.status === 'resolved').length,
    pending: conversations.filter((c) => c.status === 'pending').length,
    totalMessages: conversations.reduce((sum, conv) => sum + conv.messages.length, 0),
  }
}
