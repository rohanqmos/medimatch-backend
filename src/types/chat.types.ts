/**
 * Chat & Messaging Related Types
 */

export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'document';
export type ConversationStatus = 'active' | 'archived' | 'blocked';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  recipientId: string;
  type: MessageType;
  content: string;
  mediaUrl?: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  participantIds: [string, string];
  lastMessage?: Message;
  lastMessageTime?: string;
  unreadCount: number;
  status: ConversationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ChatParticipant {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
}

export interface SendMessageRequest {
  conversationId: string;
  type: MessageType;
  content: string;
  mediaUrl?: string;
}
