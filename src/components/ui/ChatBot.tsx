"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, User, Bot, Loader2 } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);
    setMessages(prev => [...prev, { role: "assistant", content: "" }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }
      
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader");
      
      const decoder = new TextDecoder();
      let done = false;
      let assistantText = "";
      let buffer = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || "";
          
          for (const line of lines) {
            if (line.trim().startsWith('data: ') && !line.includes('[DONE]')) {
              try {
                const data = JSON.parse(line.trim().slice(6));
                const content = data.choices[0]?.delta?.content;
                if (content) {
                  assistantText += content;
                  setMessages(prev => {
                    const newArr = [...prev];
                    newArr[newArr.length - 1] = { role: "assistant", content: assistantText };
                    return newArr;
                  });
                }
              } catch {
                // Ignore parse errors for incomplete JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => {
        const newArr = [...prev];
        newArr[newArr.length - 1] = { role: "assistant", content: "Sorry, I'm having trouble connecting right now." };
        return newArr;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Open portfolio AI assistant"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-primary text-background rounded-full shadow-lg hover:scale-105 transition-all duration-300 z-50 ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-[calc(100%-3rem)] max-w-[380px] h-[500px] max-h-[80vh] bg-surface/80 backdrop-blur-2xl border border-accent/20 rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.05)] flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-border/50 bg-background/50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                <h3 className="font-mono text-sm font-bold tracking-widest text-primary">VINAY CHAT BOT</h3>
              </div>
              <button
                type="button"
                aria-label="Close chat assistant"
                onClick={() => setIsOpen(false)}
                className="text-secondary hover:text-accent transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center flex flex-col items-center justify-center h-full text-secondary font-mono text-xs opacity-70">
                  <Bot className="w-8 h-8 mb-3 text-accent opacity-80 shadow-[0_0_15px_rgba(255,255,255,0.3)] rounded-full" />
                  <p>Ask me anything about Vinay&apos;s</p>
                  <p>experience, skills, or projects.</p>
                </div>
              )}
              
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-primary text-background' : 'bg-accent/10 text-accent border border-accent/30 shadow-[0_0_10px_rgba(255,255,255,0.2)]'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`px-4 py-3 rounded-2xl max-w-[80%] whitespace-pre-wrap text-[13px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-primary text-background rounded-tr-sm' : 'bg-surface/50 border border-border/50 backdrop-blur-md rounded-tl-sm text-primary/90'}`}>
                    {msg.content === "" && msg.role === 'assistant' ? (
                       <Loader2 className="w-4 h-4 animate-spin text-accent" />
                    ) : (
                       msg.content
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border/50 bg-background/50">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-surface border border-border rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-accent transition-colors font-sans text-primary placeholder:text-secondary/50"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 bg-primary text-background rounded-full hover:bg-accent disabled:opacity-50 disabled:hover:bg-primary transition-all duration-300"
                >
                  <Send className="w-4 h-4 -ml-0.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
