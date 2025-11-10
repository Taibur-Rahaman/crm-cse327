// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'agent';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface OAuth2Config {
  clientId: string;
  authorizationEndpoint: string;
  tokenEndpoint: string;
  redirectUri: string;
  scope: string;
}

// Issue Types
export interface Issue {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: User;
  assignedToId?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  clientId?: string;
}

export interface IssueFormData {
  title: string;
  description: string;
  status: Issue['status'];
  priority: Issue['priority'];
  assignedToId?: string;
  clientId?: string;
}

// Contact/Client Types
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  position?: string;
  avatar?: string;
  tags?: string[];
  lastInteraction?: string;
  createdAt: string;
  notes?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  position?: string;
  tags?: string[];
  notes?: string;
}

// Call Types
export interface Call {
  id: string;
  type: 'audio' | 'video';
  status: 'idle' | 'calling' | 'ringing' | 'connected' | 'ended';
  participants: {
    caller: User;
    receiver: User | Contact;
  };
  startedAt?: string;
  endedAt?: string;
  duration?: number;
}

export interface CallState {
  activeCall: Call | null;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
}

// Dashboard Stats
export interface DashboardStats {
  totalOpenIssues: number;
  totalClosedIssues: number;
  totalInProgress: number;
  totalContacts: number;
  recentIssues: Issue[];
}

// WebSocket Message Types
export interface WSMessage {
  type: 'issue_created' | 'issue_updated' | 'issue_deleted' | 'call_signal';
  payload: any;
}
