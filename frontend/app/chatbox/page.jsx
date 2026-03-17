"use client";
import { useState, useRef, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Sparkles, User, Bot, RefreshCcw, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { apiPost } from "@/lib/api";
const suggestedQuestions = [
    "What does my last analyzed project do?",
    "What technologies were detected in the repo?",
    "What is my current developer skill rating?",
    "What onboarding task should I complete next?",
];
const initialMessages = [
    {
        id: "1",
        role: "assistant",
        content: "Hello! I'm your Onboarding Buddy assistant. I can analyze your repositories, evaluate your skills, and guide your onboarding. What would you like to know?",
        timestamp: new Date().toISOString(),
    },
];
export default function ChatboxPage() {
    const [messages, setMessages] = useState([]);
    const [mounted, setMounted] = useState(false);
    const [input, setInput] = useState("");
    const [lastUserMessage, setLastUserMessage] = useState(null);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    // 1. Hydrate from localStorage
    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem("chatboxMessages");
        if (saved) {
            try {
                setMessages(JSON.parse(saved));
            }
            catch {
                setMessages(initialMessages);
            }
        }
        else {
            setMessages(initialMessages);
        }
    }, []);
    // 2. Persist to localStorage
    useEffect(() => {
        if (mounted && messages.length > 0) {
            localStorage.setItem("chatboxMessages", JSON.stringify(messages));
        }
    }, [messages, mounted]);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    const formatTime = (isoString) => {
        const d = new Date(isoString);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    const fetchBackendResponse = async (userMessage) => {
        try {
            const data = await apiPost("/chat", { message: userMessage });
            return data.response || "I couldn't generate a response. Please try again.";
        }
        catch (err) {
            console.warn("Backend chat failed, using fallback:", err);
            return "I'm having trouble connecting to the AI backend. Please make sure the backend server is running on localhost:8000.";
        }
    };
    const removeLastAssistantMessage = (msgs) => {
        const lastAssistantIndex = [...msgs].reverse().findIndex((m) => m.role === "assistant");
        if (lastAssistantIndex === -1)
            return msgs;
        const indexToRemove = msgs.length - 1 - lastAssistantIndex;
        return msgs.filter((_, idx) => idx !== indexToRemove);
    };
    const streamResponse = async (assistantId, fullText) => {
        // Break into logical chunks to simulate typing
        const chunks = fullText.split(/(?<=\n\n)|(?<=\n)|(?<=\. )/).filter(Boolean);
        let built = "";
        for (const chunk of chunks) {
            built += chunk;
            setMessages((prev) => prev.map((msg) => (msg.id === assistantId ? { ...msg, content: built } : msg)));
            await new Promise((resolve) => setTimeout(resolve, 150 + Math.random() * 200));
        }
        setIsTyping(false);
    };
    const handleSend = async (overrideInput) => {
        const messageContent = overrideInput !== undefined ? overrideInput : input;
        const trimmed = messageContent.trim();
        if (!trimmed)
            return;
        setLastUserMessage(trimmed);
        const userMessage = {
            id: Date.now().toString(),
            role: "user",
            content: trimmed,
            timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, userMessage]);
        if (overrideInput === undefined) {
            setInput("");
        }
        setIsTyping(true);
        const assistantId = `assistant-${Date.now()}`;
        const assistantPlaceholder = {
            id: assistantId,
            role: "assistant",
            content: "",
            timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantPlaceholder]);
        const response = await fetchBackendResponse(trimmed);
        await streamResponse(assistantId, response);
    };
    const handleRegenerate = async () => {
        if (!lastUserMessage)
            return;
        setIsTyping(true);
        setMessages((prev) => removeLastAssistantMessage(prev));
        const assistantId = `assistant-${Date.now()}`;
        const assistantPlaceholder = {
            id: assistantId,
            role: "assistant",
            content: "",
            timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, assistantPlaceholder]);
        const response = await fetchBackendResponse(lastUserMessage);
        await streamResponse(assistantId, response);
    };
    const handleSuggestedQuestion = (question) => {
        handleSend(question);
    };
    const handleClearChat = () => {
        setMessages(initialMessages);
        localStorage.removeItem("chatboxMessages");
        setLastUserMessage(null);
    };
    if (!mounted) {
        return (<AppLayout>
        <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
          <p className="text-muted-foreground">Loading AI Assistant...</p>
        </div>
      </AppLayout>);
    }
    return (<AppLayout>
      <div className="flex flex-col h-[calc(100vh-8rem)] min-h-[500px]">
        {/* Page Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">AI Assistant</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Ask questions about your repositories, skills, and tasks
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClearChat} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="h-4 w-4 mr-2"/>
            Clear Chat
          </Button>
        </div>

        {/* Chat Container */}
        <Card className="flex-1 flex flex-col border-border/50 bg-card/40 shadow-xl overflow-hidden">
          <CardHeader className="border-b border-border/50 pb-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary border border-primary/20 shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                  <Sparkles className="h-5 w-5"/>
                </div>
                <div>
                  <CardTitle className="text-base font-medium">Onboarding Buddy</CardTitle>
                  <p className="text-xs text-muted-foreground">Context-aware developer intelligence</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="hidden sm:flex items-center gap-2" onClick={handleRegenerate} disabled={!lastUserMessage || isTyping}>
                <RefreshCcw className="h-4 w-4"/>
                Regenerate
              </Button>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((message) => (<div key={message.id} className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <Avatar className={`h-9 w-9 shadow-sm shrink-0 ${message.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-muted border border-border"}`}>
                  <AvatarFallback className={message.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}>
                    {message.role === "assistant" ? <Bot className="h-5 w-5"/> : <User className="h-5 w-5"/>}
                  </AvatarFallback>
                </Avatar>
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3.5 shadow-sm ${message.role === "user"
                ? "bg-primary text-primary-foreground"
                : "bg-muted/60 text-foreground border border-border/40"}`}>
                  <div className="text-sm whitespace-pre-wrap leading-relaxed">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                p: ({ node, ...props }) => <p className="m-0 [&:not(:last-child)]:mb-4" {...props}/>,
                ul: ({ node, ...props }) => <ul className="list-disc pl-4 space-y-1 my-3" {...props}/>,
                ol: ({ node, ...props }) => <ol className="list-decimal pl-4 space-y-1 my-3" {...props}/>,
                code: ({ node, className, children, ...props }) => {
                    const match = /language-(\w+)/.exec(className || '');
                    const isBlock = match != null;
                    return isBlock ? (<pre className="rounded-lg bg-background/50 border border-border/50 p-3 overflow-x-auto text-sm my-3 font-mono">
                              <code className={className} {...props}>{children}</code>
                            </pre>) : (<code className="rounded bg-background/50 border border-border/30 px-1.5 py-0.5 text-xs font-mono" {...props}>
                              {children}
                            </code>);
                },
            }}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                  <div className={`flex mt-2 ${message.role === "user" ? "justify-start text-primary-foreground/70" : "justify-end text-muted-foreground"}`}>
                    <span className="text-[10px] tracking-wide uppercase font-medium">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                </div>
              </div>))}

            {isTyping && (<div className="flex gap-4">
                <Avatar className="h-9 w-9 shadow-sm shrink-0 bg-primary text-primary-foreground">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5"/>
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-2xl px-5 py-3.5 shadow-sm bg-muted/60 border border-border/40">
                  <div className="flex items-center gap-2 h-[20px]">
                    <span className="text-xs font-medium text-muted-foreground mr-1">Analyzing</span>
                    <div className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }}/>
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }}/>
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }}/>
                    </div>
                  </div>
                </div>
              </div>)}

            <div ref={messagesEndRef}/>
          </CardContent>

          {/* Suggested Questions */}
          {!isTyping && messages.length <= 2 && (<div className="px-4 sm:px-6 pb-2">
              <p className="text-xs font-medium text-muted-foreground mb-3 px-1">Suggested prompts:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question) => (<Button key={question} variant="outline" size="sm" className="text-xs bg-background hover:bg-muted font-normal rounded-full px-4 h-8 border-border/60" onClick={() => handleSuggestedQuestion(question)}>
                    {question}
                  </Button>))}
              </div>
            </div>)}

          {/* Input */}
          <div className="p-4 bg-background/50 border-t border-border/50">
            <form onSubmit={(e) => {
            e.preventDefault();
            handleSend();
        }} className="flex gap-3 max-w-4xl mx-auto w-full relative">
              <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Onboarding Buddy..." className="flex-1 bg-card border-border/60 pr-12 shadow-sm focus-visible:ring-primary/30 h-12 rounded-xl" disabled={isTyping} onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend();
            }
        }}/>
              <Button type="submit" size="icon" disabled={isTyping || !input.trim()} className="absolute right-1.5 top-1.5 h-9 w-9 rounded-lg">
                <Send className="h-4 w-4 ml-0.5"/>
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </AppLayout>);
}
