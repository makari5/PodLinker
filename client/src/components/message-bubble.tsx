import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import type { Message } from "@shared/schema";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-start gap-3 px-4 py-2 ${isUser ? "flex-row-reverse" : ""}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/30">
          <span className="text-xs font-bold text-primary">E</span>
        </div>
      )}

      <div className={`group flex flex-col gap-2 max-w-[85%] md:max-w-[65%] ${isUser ? "items-end" : "items-start"}`}>
        {message.imageUrl && (
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={message.imageUrl}
              alt="Uploaded content"
              className="max-w-[280px] max-h-[280px] object-cover rounded-xl"
              data-testid="message-image"
            />
          </div>
        )}

        {message.content && (
          <div className={`relative px-4 py-3 rounded-2xl ${
            isUser 
              ? "rounded-tr-sm bg-primary/12 border border-primary/30" 
              : "rounded-tl-sm bg-card border border-card-border"
          }`}>
            {!isUser && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="absolute -top-1 -left-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm hover-elevate active-elevate-2"
                data-testid="button-copy-message"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-green-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </Button>
            )}
            
            <p 
              className={`text-[15px] leading-relaxed whitespace-pre-wrap break-words ${
                isUser ? "text-foreground" : "text-card-foreground"
              }`}
              dir="auto"
              data-testid="message-content"
            >
              {message.content}
            </p>
          </div>
        )}

        <span className="text-xs text-muted-foreground px-1" data-testid="message-timestamp">
          {new Date(message.timestamp).toLocaleTimeString("ar-EG", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </motion.div>
  );
}
