/**
 * Notification Related Types
 */

export type NotificationType = 
  | 'match' 
  | 'message' 
  | 'like' 
  | 'profile_view' 
  | 'subscription' 
  | 'system' 
  | 'promotion';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, any>;
  read: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPreferences {
  userId: string;
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
  matchNotifications: boolean;
  messageNotifications: boolean;
  likeNotifications: boolean;
  promotionalEmails: boolean;
}
