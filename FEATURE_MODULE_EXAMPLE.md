/**
 * Example Feature Module - Chat
 * Shows how to structure self-contained features
 * 
 * This demonstrates scalability for future features like:
 * - Matches
 * - Subscriptions
 * - Notifications
 */

// File: src/features/chat/types/chat.types.ts
export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface ChatConversation {
  id: string;
  participantIds: [string, string];
  lastMessage?: ChatMessage;
  unreadCount: number;
}

---

// File: src/features/chat/services/chat.service.ts
import apiClient from '@/api/client';
import { ChatConversation, ChatMessage } from '../types/chat.types';
import { ApiResponse, PaginatedResponse } from '@/types/api.types';

export class ChatService {
  static async getConversations(
    page: number = 1
  ): Promise<PaginatedResponse<ChatConversation>> {
    const response = await apiClient.get<PaginatedResponse<ChatConversation>>(
      '/chat/conversations',
      { params: { page, limit: 20 } }
    );
    return response;
  }

  static async getMessages(
    conversationId: string,
    page: number = 1
  ): Promise<PaginatedResponse<ChatMessage>> {
    const response = await apiClient.get<PaginatedResponse<ChatMessage>>(
      `/chat/conversations/${conversationId}/messages`,
      { params: { page, limit: 50 } }
    );
    return response;
  }

  static async sendMessage(
    conversationId: string,
    text: string
  ): Promise<ChatMessage> {
    const response = await apiClient.post<ChatMessage>(
      `/chat/conversations/${conversationId}/messages`,
      { text }
    );
    return response;
  }
}

---

// File: src/features/chat/hooks/useConversations.ts
import { useApi } from '@/hooks/useApi';
import { ChatService } from '../services/chat.service';

export const useConversations = () => {
  return useApi(() => ChatService.getConversations());
};

---

// File: src/features/chat/hooks/useMessages.ts
import { useApi } from '@/hooks/useApi';
import { ChatService } from '../services/chat.service';

export const useMessages = (conversationId: string) => {
  return useApi(() => ChatService.getMessages(conversationId), !!conversationId);
};

---

// File: src/features/chat/components/MessageBubble.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChatMessage } from '../types/chat.types';
import { COLORS, SPACING } from '@/constants/theme';

interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  return (
    <View
      style={[
        styles.container,
        isOwn ? styles.ownMessage : styles.otherMessage,
      ]}
    >
      <Text
        style={[
          styles.text,
          isOwn ? styles.ownText : styles.otherText,
        ]}
      >
        {message.text}
      </Text>
      <Text style={styles.time}>
        {new Date(message.createdAt).toLocaleTimeString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.SM,
    paddingHorizontal: SPACING.LG,
  },
  ownMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  text: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: 12,
    maxWidth: '80%',
  },
  ownText: {
    backgroundColor: COLORS.PRIMARY,
    color: COLORS.WHITE,
  },
  otherText: {
    backgroundColor: COLORS.GRAY_200,
    color: COLORS.TEXT_PRIMARY,
  },
  time: {
    fontSize: 10,
    marginTop: SPACING.SM,
    color: COLORS.TEXT_TERTIARY,
  },
});

export default MessageBubble;

---

// File: src/features/chat/screens/ChatListScreen.tsx
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useConversations } from '../hooks/useConversations';
import { Loading, ErrorMessage } from '@/components/common';
import { COLORS } from '@/constants/theme';

const ChatListScreen: React.FC = () => {
  const { data, isLoading, error } = useConversations();

  if (isLoading) return <Loading fullScreen />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.items || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            {/* Render conversation item */}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_PRIMARY,
  },
});

export default ChatListScreen;

---

// File: src/features/chat/index.ts
// Export everything from this feature
export { ChatService } from './services/chat.service';
export { useConversations, useMessages } from './hooks';
export { default as ChatListScreen } from './screens/ChatListScreen';
export * from './types/chat.types';

---

// Usage in app:
import { useConversations } from '@/features/chat/hooks';
import { ChatService } from '@/features/chat/services/chat.service';

// The feature is self-contained and can be:
// 1. Imported in any component
// 2. Extended with more screens/components
// 3. Maintained independently
// 4. Reused across the app
