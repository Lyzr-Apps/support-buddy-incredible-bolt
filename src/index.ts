/**
 * Chatbot Application Exports
 *
 * This file provides convenient exports for all chatbot-related types, utilities, and hooks
 */

// ============================================================================
// TYPES
// ============================================================================
export type {
  ChatMessage,
  ChatConversation,
  AgentAPIRequest,
  AgentAPIResponse,
  ChatWidgetProps,
  AdminDashboardProps,
  ConversationItemProps,
  MessageBubbleProps,
  TypingIndicatorProps,
  ChatStatistics,
  StatusBadge,
  ConversationFilter,
  ChatConfig,
  UseChatReturn,
  UseConversationsReturn,
  ChatError,
  ChatEvent,
  AnalyticsEvent,
} from '@/types/chat'

export { ChatErrorType, ChatEventType } from '@/types/chat'

// ============================================================================
// UTILITIES
// ============================================================================
export {
  sendMessageToAgent,
  extractAgentResponse,
  formatMessageTime,
  formatMessageTimeHMS,
  generateConversationId,
  generateMessageId,
  createUserMessage,
  createAgentMessage,
  createConversation,
  getStatusBadgeClass,
  getStatusLabel,
  searchConversations,
  sortConversationsByRecent,
  getConversationStats,
} from '@/utils/chatService'

export type {
  ChatMessage as ServiceChatMessage,
  ChatConversation as ServiceChatConversation,
  AgentAPIRequest as ServiceAgentAPIRequest,
  AgentAPIResponse as ServiceAgentAPIResponse,
} from '@/utils/chatService'

// ============================================================================
// HOOKS
// ============================================================================
export { useChat, useConversations } from '@/hooks/useChat'

export type { UseChatOptions, UseConversationsReturn } from '@/hooks/useChat'

// ============================================================================
// CONFIGURATION
// ============================================================================
export {
  CHATBOT_CONFIG,
  STATUS_STYLES,
  MESSAGE_STYLES,
  BREAKPOINTS,
  FEATURE_FLAGS,
  getAgentId,
  getWidgetClasses,
  getPrimaryColor,
  isFeatureEnabled,
} from '@/config/chatbot'

// ============================================================================
// DOCUMENTATION
// ============================================================================
export { CHATBOT_GUIDE } from '@/docs/chatbot-guide'

// ============================================================================
// COMMON EXPORTS FOR CONVENIENCE
// ============================================================================

/**
 * Commonly used chat service functions
 */
export const ChatService = {
  sendMessageToAgent,
  extractAgentResponse,
  formatMessageTime,
  formatMessageTimeHMS,
  generateConversationId,
  generateMessageId,
  createUserMessage,
  createAgentMessage,
  createConversation,
  getStatusBadgeClass,
  getStatusLabel,
  searchConversations,
  sortConversationsByRecent,
  getConversationStats,
}

/**
 * Commonly used chatbot configuration
 */
export const ChatbotConfig = {
  AGENT_ID: CHATBOT_CONFIG.AGENT_ID,
  AGENT_NAME: CHATBOT_CONFIG.AGENT_NAME,
  WIDGET: CHATBOT_CONFIG.WIDGET,
  BRAND: CHATBOT_CONFIG.BRAND,
  API: CHATBOT_CONFIG.API,
  BEHAVIOR: CHATBOT_CONFIG.BEHAVIOR,
  FEATURE_FLAGS,
}
