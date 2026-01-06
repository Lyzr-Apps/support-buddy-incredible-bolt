/**
 * Chatbot Configuration
 *
 * Central configuration for the customer support chatbot
 */

export const CHATBOT_CONFIG = {
  // Agent Configuration
  AGENT_ID: '695d4efa28a3f341188df41e',
  AGENT_NAME: 'Customer Support Agent',

  // UI Configuration
  WIDGET: {
    WIDTH: 'w-96', // Tailwind width class
    HEIGHT: 'max-h-96', // Tailwind height class
    POSITION: 'bottom-4 right-4', // Tailwind positioning
    WELCOME_MESSAGE: 'Hi! How can I help you today?',
    PLACEHOLDER: 'Type your message...',
  },

  // Branding
  BRAND: {
    PRIMARY_COLOR: '#3B82F6', // Blue-600
    SECONDARY_COLOR: '#4F46E5', // Indigo-600
    SUPPORT_LABEL: 'Support',
    STATUS_ONLINE: 'Online',
    LOGO: null, // Optional: Add logo URL here
  },

  // Sample Conversations (for demo)
  SAMPLE_CONVERSATIONS: [
    {
      id: '1',
      title: 'Billing Question',
      preview: 'How do I upgrade my plan?',
      status: 'resolved' as const,
      messageCount: 2,
    },
    {
      id: '2',
      title: 'Technical Support',
      preview: 'API integration issue...',
      status: 'active' as const,
      messageCount: 2,
    },
    {
      id: '3',
      title: 'Feature Request',
      preview: 'Would love to see dark mode...',
      status: 'pending' as const,
      messageCount: 1,
    },
  ],

  // Quick Reply Suggestions (future feature)
  QUICK_REPLIES: [
    'What are your pricing plans?',
    'How do I get support?',
    'Can I upgrade my account?',
    'How do I reset my password?',
  ],

  // API Configuration
  API: {
    BASE_URL: '/api',
    AGENT_ENDPOINT: '/api/agent',
    TIMEOUT: 30000, // 30 seconds
  },

  // Behavior Configuration
  BEHAVIOR: {
    AUTO_SCROLL: true,
    SHOW_TYPING_INDICATOR: true,
    TYPING_DELAY: 1000, // milliseconds
    AUTO_FOCUS_INPUT: true,
    PERSIST_CONVERSATION: true,
    MAX_RETRIES: 3,
  },

  // Analytics (if enabled)
  ANALYTICS: {
    ENABLED: false,
    TRACK_CONVERSATIONS: false,
    TRACK_MESSAGES: false,
  },
}

// Status badge styling
export const STATUS_STYLES = {
  active: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    label: 'Active',
  },
  resolved: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    label: 'Resolved',
  },
  pending: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    label: 'Pending',
  },
}

// Message sender styles
export const MESSAGE_STYLES = {
  user: {
    bg: 'bg-blue-600',
    text: 'text-white',
    rounded: 'rounded-br-none',
    timeColor: 'text-blue-100',
  },
  agent: {
    bg: 'bg-gray-100',
    text: 'text-gray-900',
    rounded: 'rounded-bl-none',
    timeColor: 'text-gray-500',
  },
}

// Responsive breakpoints
export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

// Feature flags
export const FEATURE_FLAGS = {
  ENABLE_QUICK_REPLIES: false,
  ENABLE_FILE_UPLOAD: false,
  ENABLE_RICH_TEXT: false,
  ENABLE_EMOJI: false,
  ENABLE_SEARCH: true,
  ENABLE_EXPORT: false,
  ENABLE_ADMIN_PANEL: true,
  ENABLE_TYPING_INDICATOR: true,
}

/**
 * Get the agent ID for API calls
 */
export function getAgentId(): string {
  return CHATBOT_CONFIG.AGENT_ID
}

/**
 * Get widget styling classes
 */
export function getWidgetClasses(): string {
  return `${CHATBOT_CONFIG.WIDGET.WIDTH} ${CHATBOT_CONFIG.WIDGET.HEIGHT}`
}

/**
 * Get primary color value
 */
export function getPrimaryColor(): string {
  return CHATBOT_CONFIG.BRAND.PRIMARY_COLOR
}

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(feature: keyof typeof FEATURE_FLAGS): boolean {
  return FEATURE_FLAGS[feature]
}
