import { useState, useRef, useEffect, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ChatHeader } from "@/components/chat-header";
import { ChatInput } from "@/components/chat-input";
import { MessageBubble } from "@/components/message-bubble";
import { TypingIndicator } from "@/components/typing-indicator";
import { EmptyState } from "@/components/empty-state";
import { WelcomeOverlay } from "@/components/welcome-overlay";
import { SidebarMenu } from "@/components/sidebar-menu";
import { useWebSocket } from "@/hooks/use-websocket";
import type { Message } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function Chat() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages = [] } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
    enabled: !showWelcome,
  });

  const handleWebSocketMessage = useCallback((message: Message) => {
    queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
    
    if (message.role === "user") {
      setIsTyping(true);
    } else if (message.role === "assistant") {
      setIsTyping(false);
    }
  }, []);

  const { connected, sendMessage: sendWebSocketMessage } = useWebSocket(handleWebSocketMessage);

  const deleteMessagesMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", "/api/messages", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setIsTyping(false);
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (content: string, imageFile?: File) => {
    let imageUrl: string | undefined;

    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);
      
      try {
        const response = await fetch("/api/upload-image", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        imageUrl = data.url;
      } catch (error) {
        console.error("Failed to upload image:", error);
      }
    }

    sendWebSocketMessage("user", content, imageUrl);
  };

  const handleNewChat = async () => {
    await deleteMessagesMutation.mutateAsync();
  };

  if (showWelcome) {
    return <WelcomeOverlay onDismiss={() => setShowWelcome(false)} />;
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex-1 overflow-y-auto pb-4" data-testid="messages-container">
        {messages.length === 0 && !isTyping ? (
          <EmptyState />
        ) : (
          <div className="max-w-4xl mx-auto py-4 space-y-1">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={!connected}
      />

      <SidebarMenu
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
      />
    </div>
  );
}
