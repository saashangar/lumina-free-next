'use client';
import { useCallback, useMemo, useRef, useState } from 'react';
import { provider, seedConversations, type ChatMessage, type Conversation } from '@/lib/ai';
import { DEFAULT_MODEL_ID } from '@/lib/models';

function uid() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>(() => seedConversations());
  const [activeId, setActiveId] = useState<string>(() => seedConversations()[0]?.id ?? '');
  const [streaming, setStreaming] = useState(false);
  const stopRef = useRef(false);

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId]
  );

  const patchActive = useCallback(
    (fn: (c: Conversation) => Conversation) => {
      setConversations((prev) => prev.map((c) => (c.id === activeId ? fn(c) : c)));
    },
    [activeId]
  );

  const newChat = useCallback(() => {
    const c: Conversation = {
      id: uid(),
      title: 'New chat',
      modelId: DEFAULT_MODEL_ID,
      messages: [],
      updatedAt: Date.now(),
    };
    setConversations((prev) => [c, ...prev]);
    setActiveId(c.id);
  }, []);

  const setModel = useCallback((modelId: string) => patchActive((c) => ({ ...c, modelId })), [patchActive]);

  const stream = useCallback(
    async (history: ChatMessage[]) => {
      setStreaming(true);
      stopRef.current = false;
      const assistant: ChatMessage = { id: uid(), role: 'assistant', content: '', createdAt: Date.now() };
      patchActive((c) => ({ ...c, messages: [...history, assistant], updatedAt: Date.now() }));
      try {
        for await (const chunk of provider.streamChat({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        })) {
          if (stopRef.current) break;
          patchActive((c) => {
            const msgs = c.messages.slice();
            const last = msgs[msgs.length - 1];
            msgs[msgs.length - 1] = { ...last, content: last.content + chunk };
            return { ...c, messages: msgs };
          });
        }
      } finally {
        setStreaming(false);
      }
    },
    [patchActive]
  );

  const send = useCallback(
    async (text: string) => {
      const body = text.trim();
      if (!body || streaming || !active) return;
      const user: ChatMessage = { id: uid(), role: 'user', content: body, createdAt: Date.now() };
      const history = [...active.messages, user];
      const isFirst = active.messages.length === 0;
      patchActive((c) => ({
        ...c,
        title: isFirst ? body.slice(0, 40) : c.title,
        messages: history,
      }));
      await stream(history);
    },
    [active, streaming, patchActive, stream]
  );

  const regenerate = useCallback(async () => {
    if (!active || streaming) return;
    const msgs = active.messages.slice();
    while (msgs.length && msgs[msgs.length - 1].role === 'assistant') msgs.pop();
    if (!msgs.length) return;
    patchActive((c) => ({ ...c, messages: msgs }));
    await stream(msgs);
  }, [active, streaming, patchActive, stream]);

  const stop = useCallback(() => {
    stopRef.current = true;
  }, []);

  return {
    conversations,
    active,
    activeId,
    selectChat: setActiveId,
    newChat,
    send,
    stop,
    regenerate,
    streaming,
    setModel,
    modelId: active?.modelId ?? DEFAULT_MODEL_ID,
  };
}
