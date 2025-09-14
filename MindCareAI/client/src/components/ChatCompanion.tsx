import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  type?: "suggestion" | "insight" | "normal";
}

interface ChatCompanionProps {
  onMessageSent?: (message: string) => void;
}

export function ChatCompanion({ onMessageSent }: ChatCompanionProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your AI mental health companion. I'm here to provide support, guidance, and a listening ear whenever you need it. How are you feeling today?",
      isUser: false,
      timestamp: new Date(),
      type: "normal"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Mock AI responses for demo
  const aiResponses = [
    "I understand how you're feeling. Can you tell me more about what's been on your mind lately?",
    "That sounds challenging. Remember that it's completely normal to have these feelings. What strategies have helped you cope in the past?",
    "Thank you for sharing that with me. Your awareness of your emotions is a positive step. Have you considered trying some breathing exercises?",
    "I'm here to support you through this. Sometimes talking about our feelings can help us process them better. What would be most helpful for you right now?",
    "It's important to be gentle with yourself. Mental health is just as important as physical health. Have you been taking care of your basic needs like sleep and nutrition?",
    "Your progress, no matter how small, is worth celebrating. What's one thing you did today that you're proud of?",
    "Mindfulness can be really helpful for managing difficult emotions. Would you like me to guide you through a quick mindfulness exercise?"
  ];

  const suggestions = [
    "I'm feeling anxious today",
    "Can you help me with stress management?",
    "I'd like to practice mindfulness",
    "Tell me about coping strategies"
  ];

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      isUser: true,
      timestamp: new Date(),
      type: "normal"
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);
    onMessageSent?.(content);
    console.log("User message sent:", content);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        isUser: false,
        timestamp: new Date(),
        type: Math.random() > 0.7 ? "insight" : "normal"
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      console.log("AI response generated:", aiResponse.content);
    }, 1500 + Math.random() * 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  return (
    <div className="max-w-2xl mx-auto h-[600px] flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader className="flex-shrink-0">
          <CardTitle className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            AI Mental Health Companion
            <Badge variant="outline" className="ml-auto">
              <Sparkles className="h-3 w-3 mr-1" />
              Online
            </Badge>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages */}
          <ScrollArea className="flex-1 px-4" ref={scrollAreaRef}>
            <div className="space-y-4 py-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-3 ${message.isUser ? "justify-end" : "justify-start"}`}
                  data-testid={`message-${message.isUser ? "user" : "ai"}-${message.id}`}
                >
                  {!message.isUser && (
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback className="bg-primary/10">
                        <Bot className="h-4 w-4 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-3 ${
                      message.isUser
                        ? "bg-primary text-primary-foreground ml-auto"
                        : message.type === "insight"
                        ? "bg-accent text-accent-foreground border border-accent-border"
                        : "bg-muted"
                    }`}
                  >
                    {message.type === "insight" && !message.isUser && (
                      <div className="flex items-center gap-1 mb-2 text-xs font-medium">
                        <Sparkles className="h-3 w-3" />
                        AI Insight
                      </div>
                    )}
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <span className="text-xs opacity-70 mt-1 block">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  
                  {message.isUser && (
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-start gap-3" data-testid="typing-indicator">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary/10">
                      <Bot className="h-4 w-4 text-primary" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          
          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="px-4 py-3 border-t bg-muted/30">
              <p className="text-xs text-muted-foreground mb-2">Try asking about:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs"
                    data-testid={`suggestion-${index}`}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          {/* Input */}
          <div className="p-4 border-t bg-background">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Share your thoughts or ask for support..."
                className="flex-1"
                data-testid="input-chat-message"
                disabled={isTyping}
              />
              <Button 
                type="submit" 
                size="icon"
                disabled={!inputValue.trim() || isTyping}
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}