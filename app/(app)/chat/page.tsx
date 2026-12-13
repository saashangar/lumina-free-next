'use client';
import { useChat } from '@/hooks/use-chat';
import { ConversationList } from '@/components/chat/conversation-list';
import { ChatArea } from '@/components/chat/chat-area';

export default function ChatPage() {
  const chat = useChat();
  return (
    <div className="-m-6 flex h-[calc(100svh-3.5rem)]">
      <ConversationList
        conversations={chat.conversations}
        activeId={chat.activeId}
        onSelect={chat.selectChat}
        onNew={chat.newChat}
      />
      <ChatArea
        active={chat.active}
        modelId={chat.modelId}
        setModel={chat.setModel}
        send={chat.send}
        stop={chat.stop}
        regenerate={chat.regenerate}
        streaming={chat.streaming}
      />
    </div>
  );
}
