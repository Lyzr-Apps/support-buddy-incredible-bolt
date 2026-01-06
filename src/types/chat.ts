/**
 * Chat and Conversation Type Definitions
 */

/**
 * Represents a single message in a conversation
 */
export interface ChatMessage {
  id: string
  sender: 'user' | 'agent'
  content: string
  timestamp: Date
  metadata?: {
    conversationId?: string
    userId?: string
    sessionId?: string
    retries?: number
    error?: string
  }
}

/**
 * Represents a complete conversation
 */
export interface ChatConversation {
  id: string
  title: string
  preview: string
  timestamp: Date
  messages: ChatMessage[]
  status: 'active' | 'resolved' | 'pending'
  metadata?: {
    userId?: string
    agentId?: string
    startedAt?: Date
    resolvedAt?: Date
    tags?: string[]
    priority?: 'low' | 'normal' | 'high' | 'urgent'
  }
}

/**
 * Request format for the agent API
 */
export interface AgentAPIRequest {
  message: string
  agent_id: string
  conversation_id?: string
  user_id?: string
  session_id?: string
  assets?: string[]
}

/**
 * Response format from the agent API
 * The /api/agent endpoint returns this structure
 */
export interface AgentAPIResponse {
  success: boolean
  response?: any // Already parsed JSON from agent
  raw_response?: string // Original unparsed response
  agent_id?: string
  user_id?: string
  session_id?: string
  timestamp?: string
  error?: string
  details?: string
}

/**
 * Chat widget props
 */
export interface ChatWidgetProps {
  isOpen: boolean
  onClose: () => void
  onSendMessage: (message: string) => Promise<void>
  messages: ChatMessage[]
  isLoading: boolean
  error?: string | null
}

/**
 * Admin dashboard props
 */
export interface AdminDashboardProps {
  conversations: ChatConversation[]
  selectedConversation: ChatConversation | null
  onSelectConversation: (conversation: ChatConversation) => void
  onSendReply: (conversationId: string, message: string) => Promise<void>
  onSearchConversations: (query: string) => void
  isLoading: boolean
}

/**
 * Conversation list item props
 */
export interface ConversationItemProps {
  conversation: ChatConversation
  isSelected: boolean
  onClick: () => void
}

/**
 * Message bubble props
 */
export interface MessageBubbleProps {
  message: ChatMessage
  isUser: boolean
}

/**
 * Typing indicator props
 */
export interface TypingIndicatorProps {
  isVisible: boolean
}

/**
 * Chat statistics
 */
export interface ChatStatistics {
  total: number
  active: number
  resolved: number
  pending: number
  totalMessages: number
  averageResponseTime?: number
}

/**
 * Status badge configuration
 */
export interface StatusBadge {
  status: 'active' | 'resolved' | 'pending'
  label: string
  bgColor: string
  textColor: string
}

/**
 * Conversation filter options
 */
export interface ConversationFilter {
  status?: 'active' | 'resolved' | 'pending'
  searchQuery?: string
  dateFrom?: Date
  dateTo?: Date
  sortBy?: 'newest' | 'oldest' | 'unread'
}

/**
 * Chat configuration
 */
export interface ChatConfig {
  agentId: string
  apiBaseUrl: string
  widgetPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  widgetWidth?: string
  widgetHeight?: string
  primaryColor?: string
  welcomeMessage?: string
  placeholderText?: string
  enableTypingIndicator?: boolean
  enableAutoScroll?: boolean
  persistConversation?: boolean
  maxRetries?: number
  timeout?: number
}

/**
 * Hook return type for useChat
 */
export interface UseChatReturn {
  messages: ChatMessage[]
  conversation: ChatConversation | null
  loading: boolean
  error: string | null
  sendMessage: (content: string) => Promise<void>
  addMessage: (message: ChatMessage) => void
  clearMessages: () => void
  startNewConversation: (title: string) => void
  isTyping: boolean
}

/**
 * Hook return type for useConversations
 */
export interface UseConversationsReturn {
  conversations: ChatConversation[]
  selectedConversation: ChatConversation | null
  createConversation: (title: string) => ChatConversation
  selectConversation: (id: string) => void
  updateConversation: (id: string, updates: Partial<ChatConversation>) => void
  deleteConversation: (id: string) => void
  searchConversations: (query: string) => ChatConversation[]
}

/**
 * Error handling types
 */
export enum ChatErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  API_ERROR = 'API_ERROR',
  PARSE_ERROR = 'PARSE_ERROR',
  TIMEOUT = 'TIMEOUT',
  INVALID_INPUT = 'INVALID_INPUT',
  AGENT_ERROR = 'AGENT_ERROR',
  UNKNOWN = 'UNKNOWN',
}

export interface ChatError {
  type: ChatErrorType
  message: string
  details?: string
  retryable?: boolean
}

/**
 * Event types for chat events
 */
export enum ChatEventType {
  MESSAGE_SENT = 'MESSAGE_SENT',
  MESSAGE_RECEIVED = 'MESSAGE_RECEIVED',
  TYPING_STARTED = 'TYPING_STARTED',
  TYPING_STOPPED = 'TYPING_STOPPED',
  CONVERSATION_CREATED = 'CONVERSATION_CREATED',
  CONVERSATION_UPDATED = 'CONVERSATION_UPDATED',
  CONVERSATION_CLOSED = 'CONVERSATION_CLOSED',
  ERROR_OCCURRED = 'ERROR_OCCURRED',
  STATUS_CHANGED = 'STATUS_CHANGED',
}

export interface ChatEvent {
  type: ChatEventType
  timestamp: Date
  conversationId: string
  data?: any
}

/**
 * Analytics event for tracking
 */
export interface AnalyticsEvent {
  eventName: string
  conversationId?: string
  messageCount?: number
  duration?: number
  userAgent?: string
  timestamp?: Date
}
