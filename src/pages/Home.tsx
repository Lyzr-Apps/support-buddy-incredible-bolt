import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Search, Send, MessageCircle, X } from 'lucide-react'
import {
  ChatMessage,
  ChatConversation,
  sendMessageToAgent,
  extractAgentResponse,
  formatMessageTimeHMS,
  getStatusBadgeClass,
  getStatusLabel,
} from '@/utils/chatService'

const AGENT_ID = '695d4efa28a3f341188df41e'

type Message = ChatMessage
type Conversation = ChatConversation

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false)
  const [widgetOpen, setWidgetOpen] = useState(false)
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Billing Question',
      preview: 'How do I upgrade my plan?',
      timestamp: new Date(Date.now() - 3600000),
      messages: [
        {
          id: 'm1',
          sender: 'user',
          content: 'How do I upgrade my plan?',
          timestamp: new Date(Date.now() - 3600000)
        },
        {
          id: 'm2',
          sender: 'agent',
          content:
            'You can upgrade your plan from your account settings. Navigate to Settings > Billing, then click "Upgrade Plan" to see all available options.',
          timestamp: new Date(Date.now() - 3500000)
        }
      ],
      status: 'resolved'
    },
    {
      id: '2',
      title: 'Technical Support',
      preview: 'API integration issue...',
      timestamp: new Date(Date.now() - 7200000),
      messages: [
        {
          id: 'm3',
          sender: 'user',
          content: 'I am getting an authentication error with the API',
          timestamp: new Date(Date.now() - 7200000)
        },
        {
          id: 'm4',
          sender: 'agent',
          content:
            'Please check that your API key is correct and has the necessary permissions. You can regenerate your key in the API settings.',
          timestamp: new Date(Date.now() - 7100000)
        }
      ],
      status: 'active'
    },
    {
      id: '3',
      title: 'Feature Request',
      preview: 'Would love to see dark mode...',
      timestamp: new Date(Date.now() - 86400000),
      messages: [
        {
          id: 'm5',
          sender: 'user',
          content: 'Would love to see a dark mode feature',
          timestamp: new Date(Date.now() - 86400000)
        }
      ],
      status: 'pending'
    }
  ])

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [messageInput, setMessageInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [widgetMessages, setWidgetMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'agent',
      content: 'Hi! How can I help you today?',
      timestamp: new Date()
    }
  ])
  const [widgetInput, setWidgetInput] = useState('')
  const [widgetLoading, setWidgetLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const widgetScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [selectedConversation?.messages])

  useEffect(() => {
    if (widgetScrollRef.current) {
      widgetScrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [widgetMessages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageInput.trim() || !selectedConversation) return

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: messageInput,
      timestamp: new Date()
    }

    setMessageInput('')
    setLoading(true)

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === selectedConversation.id) {
        return {
          ...conv,
          messages: [...conv.messages, userMessage]
        }
      }
      return conv
    })
    setConversations(updatedConversations)
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, userMessage]
    })

    try {
      const apiResponse = await sendMessageToAgent({
        agent_id: AGENT_ID,
        message: messageInput,
        conversation_id: selectedConversation.id
      })

      const agentResponseText = extractAgentResponse(apiResponse)

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        content: agentResponseText,
        timestamp: new Date()
      }

      const finalConversations = updatedConversations.map((conv) => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, agentMessage]
          }
        }
        return conv
      })
      setConversations(finalConversations)
      setSelectedConversation({
        ...selectedConversation,
        messages: [...updatedConversations[0].messages, agentMessage]
      })
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'agent',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id === selectedConversation.id) {
            return {
              ...conv,
              messages: [...conv.messages, errorMessage]
            }
          }
          return conv
        })
      )
    } finally {
      setLoading(false)
    }
  }

  const handleWidgetSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!widgetInput.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: widgetInput,
      timestamp: new Date()
    }

    setWidgetInput('')
    setWidgetLoading(true)
    setWidgetMessages((prev) => [...prev, userMessage])

    try {
      const apiResponse = await sendMessageToAgent({
        agent_id: AGENT_ID,
        message: widgetInput
      })

      const agentResponseText = extractAgentResponse(apiResponse)

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        content: agentResponseText,
        timestamp: new Date()
      }

      setWidgetMessages((prev) => [...prev, agentMessage])
    } catch (error) {
      console.error('Error sending widget message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        sender: 'agent',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }
      setWidgetMessages((prev) => [...prev, errorMessage])
    } finally {
      setWidgetLoading(false)
    }
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.preview.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatTime = (date: Date) => {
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

  if (showAdmin) {
    return (
      <div className="flex h-screen bg-gray-100">
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Support</h1>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full text-left p-3 rounded-lg mb-2 transition-colors ${
                    selectedConversation?.id === conv.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{conv.title}</p>
                      <p className="text-sm text-gray-500 truncate">{conv.preview}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className={`text-xs ${getStatusBadgeClass(conv.status)}`}>
                          {getStatusLabel(conv.status)}
                        </Badge>
                        <span className="text-xs text-gray-400">{formatTime(conv.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b border-gray-200 p-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedConversation?.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{selectedConversation?.messages.length} messages</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowAdmin(false)}
              className="bg-blue-600 text-white hover:bg-blue-700 border-0"
            >
              Close Admin
            </Button>
          </div>

          {selectedConversation ? (
            <>
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-3 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-blue-600 text-white rounded-br-none'
                            : 'bg-gray-200 text-gray-900 rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <span className={`text-xs mt-1 block ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                          {formatMessageTimeHMS(message.timestamp)}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              <form onSubmit={handleSendMessage} className="p-6 border-t border-gray-200 bg-white">
                <div className="flex gap-2">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Type your response..."
                    disabled={loading}
                  />
                  <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                    {loading ? 'Sending...' : <Send className="h-4 w-4" />}
                  </Button>
                </div>
              </form>
            </>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Customer Support Portal</h1>
          <p className="text-gray-600">Experience our Intercom-style support widget</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card className="p-8 bg-white">
            <MessageCircle className="h-12 w-12 text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Chat Widget</h2>
            <p className="text-gray-600 mb-6">
              Click the chat button in the bottom-right corner to start a conversation with our AI support agent.
            </p>
            <Button
              onClick={() => setWidgetOpen(!widgetOpen)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {widgetOpen ? 'Close Widget' : 'Open Chat Widget'}
            </Button>
          </Card>

          <Card className="p-8 bg-white">
            <MessageCircle className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h2>
            <p className="text-gray-600 mb-6">
              View all conversations, search through history, and manage customer support tickets.
            </p>
            <Button
              onClick={() => setShowAdmin(true)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Open Admin Dashboard
            </Button>
          </Card>
        </div>

        <Card className="p-8 bg-white">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Chat Widget</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Floating widget in bottom-right corner</li>
                <li>✓ Expandable chat window (400x600px)</li>
                <li>✓ Real-time message display</li>
                <li>✓ Typing indicators</li>
                <li>✓ Message timestamps</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Admin Dashboard</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ View all conversations</li>
                <li>✓ Search & filter support</li>
                <li>✓ Full conversation history</li>
                <li>✓ Status tracking</li>
                <li>✓ Timestamp information</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {widgetOpen && (
        <div className="fixed bottom-4 right-4 w-96 h-screen max-h-96 bg-white rounded-lg shadow-2xl flex flex-col border border-gray-200">
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5" />
              <div>
                <p className="font-semibold">Support</p>
                <p className="text-xs text-blue-100">Online</p>
              </div>
            </div>
            <button
              onClick={() => setWidgetOpen(false)}
              className="hover:bg-blue-700 p-1 rounded transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {widgetMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p>{message.content}</p>
                    <span className={`text-xs mt-1 block ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                      {formatMessageTimeHMS(message.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
              {widgetLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 px-3 py-2 rounded-lg rounded-bl-none">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={widgetScrollRef} />
            </div>
          </ScrollArea>

          <form onSubmit={handleWidgetSendMessage} className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={widgetInput}
                onChange={(e) => setWidgetInput(e.target.value)}
                placeholder="Type your message..."
                disabled={widgetLoading}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={widgetLoading}
                className="bg-blue-600 hover:bg-blue-700 px-3"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      )}

      {!widgetOpen && (
        <button
          onClick={() => setWidgetOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all hover:shadow-xl"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
