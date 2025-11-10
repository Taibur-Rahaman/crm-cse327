// Constants for the application
export const APP_NAME = 'CRM System';
export const APP_VERSION = '1.0.0';

// Issue Status
export const ISSUE_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
} as const;

export const ISSUE_STATUS_LABELS = {
  [ISSUE_STATUS.OPEN]: 'Open',
  [ISSUE_STATUS.IN_PROGRESS]: 'In Progress',
  [ISSUE_STATUS.RESOLVED]: 'Resolved',
  [ISSUE_STATUS.CLOSED]: 'Closed',
};

export const ISSUE_STATUS_COLORS = {
  [ISSUE_STATUS.OPEN]: 'bg-yellow-100 text-yellow-800',
  [ISSUE_STATUS.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
  [ISSUE_STATUS.RESOLVED]: 'bg-green-100 text-green-800',
  [ISSUE_STATUS.CLOSED]: 'bg-gray-100 text-gray-800',
};

// Issue Priority
export const ISSUE_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export const ISSUE_PRIORITY_LABELS = {
  [ISSUE_PRIORITY.LOW]: 'Low',
  [ISSUE_PRIORITY.MEDIUM]: 'Medium',
  [ISSUE_PRIORITY.HIGH]: 'High',
  [ISSUE_PRIORITY.URGENT]: 'Urgent',
};

export const ISSUE_PRIORITY_COLORS = {
  [ISSUE_PRIORITY.LOW]: 'bg-gray-100 text-gray-800',
  [ISSUE_PRIORITY.MEDIUM]: 'bg-blue-100 text-blue-800',
  [ISSUE_PRIORITY.HIGH]: 'bg-orange-100 text-orange-800',
  [ISSUE_PRIORITY.URGENT]: 'bg-red-100 text-red-800',
};

// Call Status
export const CALL_STATUS = {
  IDLE: 'idle',
  CALLING: 'calling',
  RINGING: 'ringing',
  CONNECTED: 'connected',
  ENDED: 'ended',
} as const;

export const CALL_TYPE = {
  AUDIO: 'audio',
  VIDEO: 'video',
} as const;

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  AGENT: 'agent',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  ISSUES: '/api/issues',
  CONTACTS: '/api/contacts',
  USERS: '/api/users',
  AUTH: '/api/auth',
} as const;

// WebSocket Events
export const WS_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ISSUE_CREATED: 'issue_created',
  ISSUE_UPDATED: 'issue_updated',
  ISSUE_DELETED: 'issue_deleted',
  CALL_SIGNAL: 'call_signal',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
} as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Date Formats
export const DATE_FORMAT = 'MMM dd, yyyy';
export const DATETIME_FORMAT = 'MMM dd, yyyy HH:mm';
export const TIME_FORMAT = 'HH:mm';

// WebRTC Configuration
export const WEBRTC_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

// Timeouts (in milliseconds)
export const TIMEOUTS = {
  API_REQUEST: 30000,
  DEBOUNCE_SEARCH: 300,
  TOAST_DURATION: 3000,
  CALL_TIMEOUT: 30000,
};

// Validation Rules
export const VALIDATION = {
  EMAIL_MAX_LENGTH: 255,
  NAME_MAX_LENGTH: 100,
  PHONE_MAX_LENGTH: 20,
  TITLE_MAX_LENGTH: 200,
  DESCRIPTION_MAX_LENGTH: 2000,
  NOTES_MAX_LENGTH: 1000,
};

// Feature Flags (for gradual rollout)
export const FEATURES = {
  WEBSOCKET_ENABLED: true,
  WEBRTC_ENABLED: true,
  OAUTH2_ENABLED: true,
  DEMO_MODE_ENABLED: true,
} as const;
