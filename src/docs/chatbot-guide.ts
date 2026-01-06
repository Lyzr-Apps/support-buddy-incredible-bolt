/**
 * CUSTOMER SUPPORT CHATBOT - IMPLEMENTATION GUIDE
 *
 * This file documents the complete chatbot implementation including:
 * - Architecture overview
 * - Component structure
 * - Usage examples
 * - Configuration options
 * - API integration
 */

/**
 * ARCHITECTURE OVERVIEW
 * =====================
 *
 * The chatbot is built with the following structure:
 *
 * ┌─────────────────────────────────────────────────────────────┐
 * │ Main Application (Home.tsx)                                 │
 * │ - Main chat portal page                                     │
 * │ - Floating chat widget                                      │
 * │ - Admin dashboard                                           │
 * └─────────────────────────────────────────────────────────────┘
 *         ↓
 * ┌─────────────────────────────────────────────────────────────┐
 * │ Core Utilities & Hooks                                      │
 * │                                                             │
 * │ - chatService.ts: Message/conversation management         │
 * │ - useChat.ts: React hooks for chat state                  │
 * │ - useConversations.ts: Conversation management            │
 * │ - chatbot.ts: Configuration                               │
 * └─────────────────────────────────────────────────────────────┘
 *         ↓
 * ┌─────────────────────────────────────────────────────────────┐
 * │ API Layer (via /api/agent proxy)                           │
 * │                                                             │
 * │ Request:  /api/agent (POST)                                │
 * │ {                                                           │
 * │   agent_id: "695d4efa28a3f341188df41e",                   │
 * │   message: "user message",                                 │
 * │   conversation_id?: "optional-id",                         │
 * │   user_id?: "optional-user-id",                            │
 * │   session_id?: "optional-session-id"                       │
 * │ }                                                           │
 * │                                                             │
 * │ Response:                                                   │
 * │ {                                                           │
 * │   success: boolean,                                         │
 * │   response: any,  // ALREADY PARSED JSON!                  │
 * │   raw_response?: string,                                    │
 * │   agent_id: string,                                        │
 * │   user_id: string,                                         │
 * │   session_id: string,                                      │
 * │   timestamp: string                                        │
 * │ }                                                           │
 * └─────────────────────────────────────────────────────────────┘
 *         ↓
 * ┌─────────────────────────────────────────────────────────────┐
 * │ Backend Agent (FastAPI on port 8889)                        │
 * │                                                             │
 * │ - Handles agent communication                              │
 * │ - Manages conversation state                               │
 * │ - Returns parsed JSON responses                            │
 * └─────────────────────────────────────────────────────────────┘
 */

/**
 * COMPONENT STRUCTURE
 * ===================
 *
 * Home.tsx (Single-file component with two main views)
 * ├─ Main Portal View
 * │  ├─ Hero Section
 * │  │  ├─ Chat Widget Card (launch button)
 * │  │  └─ Admin Dashboard Card (launch button)
 * │  └─ Features Section
 * │
 * ├─ Chat Widget (Fixed position, bottom-right)
 * │  ├─ Widget Header
 * │  │  ├─ Support label
 * │  │  ├─ Online status
 * │  │  └─ Close button
 * │  ├─ Messages Display (ScrollArea)
 * │  │  ├─ Agent message bubbles (left, gray)
 * │  │  ├─ User message bubbles (right, blue)
 * │  │  ├─ Typing indicator (animated)
 * │  │  └─ Timestamps
 * │  └─ Message Input
 * │     ├─ Text input field
 * │     └─ Send button
 * │
 * └─ Admin Dashboard (Full page, replaces main view)
 *    ├─ Sidebar
 *    │  ├─ Header with search
 *    │  └─ Conversation list
 *    │     ├─ Title
 *    │     ├─ Preview
 *    │     ├─ Status badge
 *    │     └─ Timestamp
 *    └─ Main Panel
 *       ├─ Conversation header
 *       ├─ Message thread
 *       └─ Reply input
 */

/**
 * KEY FEATURES
 * ============
 */

/**
 * 1. CHAT WIDGET
 *
 * The floating chat widget provides customer-facing support:
 *
 * - Launches from bottom-right corner button
 * - 400px wide, 600px max height
 * - Expandable/collapsible
 * - Real-time message display
 * - Typing indicators (animated dots)
 * - Auto-scrolling to latest message
 * - Message timestamps (HH:MM format)
 * - Persistent conversation memory
 * - Professional blue theme
 *
 * Usage:
 * - Click the floating button in bottom-right
 * - Type a message and press Enter or click Send
 * - Agent responds in real-time
 * - Close button (X) minimizes the widget
 */

/**
 * 2. ADMIN DASHBOARD
 *
 * Full-featured admin interface for managing support tickets:
 *
 * - View all conversations (sample data included)
 * - Search conversations by title/content
 * - View conversation details
 * - Track conversation status (active, resolved, pending)
 * - Filter by status with color-coded badges
 * - See message count and timestamps
 * - Reply to conversations directly
 * - Responsive layout with sidebar
 * - Professional gray/blue theme
 *
 * Sidebar Features:
 * - Search bar to filter conversations
 * - Conversation list with previews
 * - Status indicators
 * - Time-based sorting
 * - One-click conversation selection
 *
 * Conversation View:
 * - Full message thread
 * - Auto-scrolling
 * - Ability to reply
 * - Loading states
 * - Error handling
 */

/**
 * 3. MESSAGE MANAGEMENT
 *
 * Features for handling messages:
 *
 * - User messages: Right-aligned, blue background, white text
 * - Agent messages: Left-aligned, gray background, dark text
 * - Timestamps: Displayed below each message
 * - Typing indicator: Animated dots while waiting for response
 * - Auto-scrolling: Automatically scrolls to latest message
 * - Conversation memory: Maintains full chat history
 * - Error handling: Shows error messages in chat
 * - Loading states: Disables input while processing
 */

/**
 * 4. API INTEGRATION
 *
 * The application integrates with the Customer Support Agent via:
 *
 * Endpoint: /api/agent (POST)
 * Proxy: Routes to FastAPI backend on port 8889
 *
 * Request Format:
 * {
 *   agent_id: "695d4efa28a3f341188df41e",  // Required
 *   message: "user input",                   // Required
 *   conversation_id: "optional-conv-id",     // Optional: for conversation continuity
 *   user_id: "optional-user-id",             // Optional: for user tracking
 *   session_id: "optional-session-id"        // Optional: for session management
 * }
 *
 * Response Format:
 * {
 *   success: true/false,
 *   response: any,  // ALREADY PARSED! Don't use JSON.parse()
 *   raw_response: "string",  // Original response as string
 *   agent_id: "...",
 *   user_id: "...",
 *   session_id: "...",
 *   timestamp: "ISO string"
 * }
 *
 * Error Handling:
 * - Network errors: Caught and displayed to user
 * - API errors: Returned in response.error
 * - Parsing errors: Falls back to raw_response
 * - Empty responses: Shows "No response received"
 *
 * Key: The /api/agent endpoint already parses the response JSON,
 * so data.response is an object, not a string!
 */

/**
 * USAGE EXAMPLES
 * ==============
 */

/**
 * Example 1: Basic Chat Widget Usage
 *
 * The chat widget is built into the main portal page:
 *
 * 1. User clicks the floating button in bottom-right
 * 2. Widget opens with welcome message
 * 3. User types a question (e.g., "How do I upgrade my plan?")
 * 4. User presses Enter or clicks Send button
 * 5. Message appears in user (blue) bubble with timestamp
 * 6. Loading state shows while waiting for response
 * 7. Agent message appears in gray bubble with timestamp
 * 8. User can continue conversation
 * 9. Click X to close widget (preserves conversation)
 *
 * import { useState } from 'react'
 *
 * export default function App() {
 *   const [widgetOpen, setWidgetOpen] = useState(false)
 *
 *   return (
 *     <>
 *       <Home />  // Main app with embedded widget
 *
 *       {widgetOpen && (
 *         <ChatWidget />  // Floating widget
 *       )}
 *     </>
 *   )
 * }
 */

/**
 * Example 2: Using Chat Service Directly
 *
 * For custom implementations, use the chat service:
 *
 * import { sendMessageToAgent, extractAgentResponse } from '@/utils/chatService'
 *
 * async function handleMessage(userMessage: string) {
 *   try {
 *     const response = await sendMessageToAgent({
 *       agent_id: '695d4efa28a3f341188df41e',
 *       message: userMessage,
 *       conversation_id: 'optional-id'
 *     })
 *
 *     if (response.success) {
 *       const agentText = extractAgentResponse(response)
 *       console.log('Agent says:', agentText)
 *       // Display response to user
 *     } else {
 *       console.error('Error:', response.error)
 *     }
 *   } catch (error) {
 *     console.error('Failed to send message:', error)
 *   }
 * }
 */

/**
 * Example 3: Using useChat Hook
 *
 * For React components, use the useChat hook:
 *
 * import { useChat } from '@/hooks/useChat'
 *
 * export function ChatComponent() {
 *   const { messages, loading, error, sendMessage } = useChat({
 *     agentId: '695d4efa28a3f341188df41e'
 *   })
 *
 *   return (
 *     <div>
 *       {messages.map(msg => (
 *         <div key={msg.id} className={msg.sender === 'user' ? 'text-right' : 'text-left'}>
 *           {msg.content}
 *         </div>
 *       ))}
 *       {loading && <p>Loading...</p>}
 *       {error && <p>Error: {error}</p>}
 *       <button onClick={() => sendMessage('Hello!')}>Send</button>
 *     </div>
 *   )
 * }
 */

/**
 * Example 4: Using useConversations Hook
 *
 * For managing multiple conversations:
 *
 * import { useConversations } from '@/hooks/useChat'
 *
 * export function ConversationManager() {
 *   const {
 *     conversations,
 *     selectedConversation,
 *     createConversation,
 *     selectConversation,
 *     searchConversations
 *   } = useConversations()
 *
 *   return (
 *     <div>
 *       <button onClick={() => createConversation('New Issue')}>
 *         New Conversation
 *       </button>
 *
 *       {conversations.map(conv => (
 *         <div
 *           key={conv.id}
 *           onClick={() => selectConversation(conv.id)}
 *           className={selectedConversation?.id === conv.id ? 'selected' : ''}
 *         >
 *           {conv.title}
 *         </div>
 *       ))}
 *     </div>
 *   )
 * }
 */

/**
 * CONFIGURATION
 * =============
 *
 * All configuration is centralized in src/config/chatbot.ts:
 *
 * - AGENT_ID: The customer support agent ID
 * - WIDGET: Width, height, position, messages
 * - BRAND: Colors, labels, branding
 * - API: Endpoint, timeout, retry settings
 * - BEHAVIOR: Auto-scroll, persistence, typing delays
 * - FEATURE_FLAGS: Enable/disable features
 *
 * To customize:
 * 1. Edit src/config/chatbot.ts
 * 2. Update CHATBOT_CONFIG object
 * 3. Apply changes immediately (no rebuild needed for most settings)
 *
 * Example:
 * export const CHATBOT_CONFIG = {
 *   AGENT_ID: 'your-agent-id',
 *   WIDGET: {
 *     WIDTH: 'w-96',
 *     WELCOME_MESSAGE: 'Custom welcome message'
 *   },
 *   BRAND: {
 *     PRIMARY_COLOR: '#000000'
 *   }
 * }
 */

/**
 * FILE STRUCTURE
 * ==============
 *
 * src/
 * ├─ pages/
 * │  └─ Home.tsx              Main application with chat widget & dashboard
 * │
 * ├─ utils/
 * │  ├─ chatService.ts        Message/conversation management
 * │  ├─ aiAgent.ts            Direct agent API calls (pre-existing)
 * │  └─ fileUpload.ts         File upload utilities (pre-existing)
 * │
 * ├─ hooks/
 * │  └─ useChat.ts            React hooks for chat state
 * │
 * ├─ config/
 * │  └─ chatbot.ts            Centralized configuration
 * │
 * ├─ components/ui/           shadcn/ui components (pre-existing)
 * │
 * ├─ types/
 * │  └─ index.ts              TypeScript type definitions
 * │
 * └─ lib/
 *    └─ utils.ts              Helper functions (cn, formatDate, etc)
 */

/**
 * STYLING & THEMING
 * =================
 *
 * The application uses Tailwind CSS with a professional color scheme:
 *
 * Primary Colors:
 * - Blue-600 (#3B82F6): User messages, buttons, accents
 * - Indigo-600 (#4F46E5): Secondary buttons, highlights
 * - Gray-100/200: Agent messages, backgrounds
 *
 * Component-Specific Styles:
 * - Chat bubbles: Rounded corners, subtle shadows
 * - Buttons: Hover states, disabled states
 * - Inputs: Focus states, placeholder text
 * - Badges: Status indicators with appropriate colors
 *
 * Responsive Design:
 * - Mobile: Full-width widget (adapts to screen size)
 * - Tablet: Proportional sizing
 * - Desktop: Fixed 400x600px widget
 *
 * Dark Mode Support:
 * - Currently uses light theme
 * - Can be extended with dark mode variants using CSS variables
 */

/**
 * PRODUCTION DEPLOYMENT
 * =====================
 *
 * Before deploying to production:
 *
 * 1. Build the application:
 *    npm run build
 *
 * 2. Check build output:
 *    dist/ directory should contain:
 *    - index.html
 *    - assets/index-*.js (JavaScript bundle)
 *    - assets/index-*.css (Styles bundle)
 *
 * 3. Update configuration:
 *    - Set correct AGENT_ID in src/config/chatbot.ts
 *    - Update API_BASE_URL if needed
 *    - Configure FEATURE_FLAGS as needed
 *
 * 4. Environment variables (if applicable):
 *    - No environment variables required for basic setup
 *    - Agent ID is hardcoded in config (can be moved to env if needed)
 *
 * 5. CORS & Security:
 *    - /api/agent endpoint is proxied through backend
 *    - No CORS issues expected
 *    - All requests go through secure FastAPI server
 *
 * 6. Performance:
 *    - Bundle size: ~138 KB gzipped
 *    - Stylesheet size: ~13 KB gzipped
 *    - Loads all dependencies on first visit
 *
 * 7. Browser Support:
 *    - Modern browsers (ES2020+)
 *    - React 18+
 *    - No IE11 support
 */

/**
 * TROUBLESHOOTING
 * ===============
 *
 * Issue: Chat widget not appearing
 * Solution:
 * - Check if widgetOpen state is true
 * - Verify widget is not hidden by CSS (z-index issues)
 * - Check browser console for errors
 *
 * Issue: Messages not sending
 * Solution:
 * - Verify AGENT_ID is correct
 * - Check network tab in browser DevTools
 * - Verify /api/agent endpoint is accessible
 * - Check agent status and authentication
 *
 * Issue: Agent not responding
 * Solution:
 * - Verify agent is running and healthy
 * - Check backend logs for errors
 * - Verify agent has knowledge base configured
 * - Check if agent is in the correct state
 *
 * Issue: Styling not appearing correctly
 * Solution:
 * - Verify Tailwind CSS is properly configured
 * - Check for CSS conflicts
 * - Clear browser cache
 * - Rebuild with: npm run build
 *
 * Issue: Build errors
 * Solution:
 * - Run: npm install
 * - Delete node_modules and reinstall
 * - Check Node version (requires 16+)
 * - Review console error messages
 */

/**
 * FUTURE ENHANCEMENTS
 * ===================
 *
 * Potential features for future development:
 *
 * 1. File Upload Support
 *    - Allow users to attach files
 *    - Use /api/upload endpoint
 *    - Display file previews
 *
 * 2. Quick Reply Buttons
 *    - Suggest common questions
 *    - Auto-populate based on intent
 *    - Improve user experience
 *
 * 3. Rich Text Support
 *    - Markdown rendering
 *    - Code syntax highlighting
 *    - Link previews
 *
 * 4. Conversation Export
 *    - Export as PDF
 *    - Export as email
 *    - Archive conversations
 *
 * 5. Multi-Language Support
 *    - i18n integration
 *    - Language switcher
 *    - RTL language support
 *
 * 6. Advanced Analytics
 *    - Track conversation metrics
 *    - User engagement stats
 *    - Response time tracking
 *
 * 7. Custom Branding
 *    - Logo upload
 *    - Custom color scheme
 *    - Branded messages
 *
 * 8. Integration with CRM
 *    - Pull customer data
 *    - Update ticket status
 *    - Link conversations
 */

export const CHATBOT_GUIDE = {
  version: '1.0.0',
  lastUpdated: '2025-01-06',
  agentId: '695d4efa28a3f341188df41e',
  status: 'production',
}
