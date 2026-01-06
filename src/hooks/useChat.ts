/**
 * useChat Hook
 *
 * Custom hook for managing chat conversations and messages
 */

import { useState, useCallback, useRef } from 'react'
import {
  ChatMessage,
  ChatConversation,
  sendMessageToAgent,
  extractAgentResponse,
  createUserMessage,
  createAgentMessage,
  generateConversationId,
  generateMessageId,
} from '@/utils/chatService'

export interface UseChatOptions {
  agentId: string
  conversationId?: string
}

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
 * Hook for managing chat conversations with the support agent
 */
export function useChat(options: UseChatOptions): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      content: 'Hi! How can I help you today?',
      timestamp: new Date(),
    },
  ])

  const [conversation, setConversation] = useState<ChatConversation | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isTyping, setIsTyping] = useState(false)
  const conversationIdRef = useRef(options.conversationId || generateConversationId())

  const addMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message])
  }, [])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return

      const userMessage = createUserMessage(content)
      addMessage(userMessage)
      setLoading(true)
      setIsTyping(true)
      setError(null)

      try {
        const apiResponse = await sendMessageToAgent({
          agent_id: options.agentId,
          message: content,
          conversation_id: conversationIdRef.current,
        })

        if (!apiResponse.success) {
          setError(apiResponse.error || 'Failed to get response')
          addMessage(
            createAgentMessage(
              apiResponse.error || 'Sorry, I encountered an error. Please try again.'
            )
          )
          return
        }

        const agentResponseText = extractAgentResponse(apiResponse)
        const agentMessage = createAgentMessage(agentResponseText)
        addMessage(agentMessage)
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unexpected error occurred'
        setError(errorMessage)
        addMessage(createAgentMessage('Sorry, I encountered an error. Please try again.'))
      } finally {
        setLoading(false)
        setIsTyping(false)
      }
    },
    [options.agentId, addMessage]
  )

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'agent',
        content: 'Hi! How can I help you today?',
        timestamp: new Date(),
      },
    ])
    setConversation(null)
    setError(null)
  }, [])

  const startNewConversation = useCallback((title: string) => {
    conversationIdRef.current = generateConversationId()
    clearMessages()
    setConversation({
      id: conversationIdRef.current,
      title,
      preview: 'New conversation',
      timestamp: new Date(),
      messages: [],
      status: 'active',
    })
  }, [clearMessages])

  return {
    messages,
    conversation,
    loading,
    error,
    sendMessage,
    addMessage,
    clearMessages,
    startNewConversation,
    isTyping,
  }
}

/**
 * Hook for managing multiple conversations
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

export function useConversations(
  initialConversations: ChatConversation[] = []
): UseConversationsReturn {
  const [conversations, setConversations] = useState<ChatConversation[]>(
    initialConversations
  )
  const [selectedConversation, setSelectedConversation] = useState<ChatConversation | null>(
    conversations[0] || null
  )

  const createConversation = useCallback(
    (title: string): ChatConversation => {
      const newConversation: ChatConversation = {
        id: generateConversationId(),
        title,
        preview: 'New conversation',
        timestamp: new Date(),
        messages: [],
        status: 'active',
      }
      setConversations((prev) => [newConversation, ...prev])
      setSelectedConversation(newConversation)
      return newConversation
    },
    []
  )

  const selectConversation = useCallback((id: string) => {
    setSelectedConversation((prev) =>
      conversations.find((c) => c.id === id) || prev
    )
  }, [conversations])

  const updateConversation = useCallback((id: string, updates: Partial<ChatConversation>) => {
    setConversations((prev) =>
      prev.map((conv) => (conv.id === id ? { ...conv, ...updates } : conv))
    )
    setSelectedConversation((prev) =>
      prev && prev.id === id ? { ...prev, ...updates } : prev
    )
  }, [])

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id))
    setSelectedConversation((prev) => (prev?.id === id ? null : prev))
  }, [])

  const searchConversations = useCallback((query: string): ChatConversation[] => {
    if (!query.trim()) return conversations

    const lowerQuery = query.toLowerCase()
    return conversations.filter(
      (conv) =>
        conv.title.toLowerCase().includes(lowerQuery) ||
        conv.preview.toLowerCase().includes(lowerQuery) ||
        conv.messages.some((msg) => msg.content.toLowerCase().includes(lowerQuery))
    )
  }, [conversations])

  return {
    conversations,
    selectedConversation,
    createConversation,
    selectConversation,
    updateConversation,
    deleteConversation,
    searchConversations,
  }
}
