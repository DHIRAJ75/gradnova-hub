
"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, Loader2, Sparkles, Trash2, Zap, ArrowRight, ShieldCheck } from "lucide-react"
import { generateChatResponse } from "@/ai/flows/ai-chat-flow"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import Link from "next/link"
import knowledgeBase from "@/app/lib/chat-knowledge-base.json"

interface Message {
  role: 'user' | 'model'
  content: string
  action?: { label: string; href: string } | null
}

export default function AIChat() {
  const { toast } = useToast()
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hi! I'm NOVA. High-Speed Intelligence mode is active. How can I guide you today?" }
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  const quickTopics = [
    { label: "Calculate my SGPA", query: "How do I calculate my SGPA?" },
    { label: "Top Career Trends", query: "What are the high demand careers for the next 5 years?" },
    { label: "Build a Resume", query: "Can you help me build a professional resume?" },
    { label: "Interview Prep", query: "I need common interview questions for software engineering." }
  ]

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, loading])

  const findInstantAnswer = (query: string) => {
    const lowerQuery = query.toLowerCase()
    return knowledgeBase.instantAnswers.find(answer => 
      answer.keywords.some(keyword => lowerQuery.includes(keyword))
    )
  }

  const handleSend = async (e?: React.FormEvent, customQuery?: string) => {
    e?.preventDefault()
    const query = customQuery || input
    if (!query.trim() || loading) return

    const userMessage: Message = { role: 'user', content: query }
    setMessages(prev => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // LAYER 1: INSTANT LOCAL SEARCH (Zero-wait response for common queries)
    const instantMatch = findInstantAnswer(query)
    if (instantMatch) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          role: 'model', 
          content: instantMatch.response,
          action: instantMatch.action
        }])
        setLoading(false)
      }, 300)
      return
    }

    // LAYER 2: AI GENERATION (With high-resilience 5x retry loop)
    try {
      const response = await generateChatResponse({
        history: messages.map(m => ({ role: m.role, content: m.content })),
        prompt: query
      })
      
      setMessages(prev => [...prev, { role: 'model', content: response.text }])
    } catch (error: any) {
      const errorMsg = error?.message || "";
      const isQuotaError = errorMsg.includes("QUOTA_EXCEEDED") || errorMsg.includes("429");

      if (isQuotaError) {
        // LAYER 3: PEAK TRAFFIC FALLBACK
        const emergencyLocalMatch = findInstantAnswer(query);
        if (emergencyLocalMatch) {
            setMessages(prev => [...prev, { 
                role: 'model', 
                content: `The AI Intelligence core is at peak capacity, but I've pulled this info from my local cache: ${emergencyLocalMatch.response}`,
                action: emergencyLocalMatch.action
            }]);
        } else {
            setMessages(prev => [...prev, { 
                role: 'model', 
                content: "The AI Intelligence Network is currently handling a massive surge. To avoid any delays, I've switched to High-Speed Local mode. You can access my core modules directly for instant results:",
                action: { label: "Explore Hub Tools", href: "/" }
            }]);
        }
      } else {
        toast({
          title: "Connection Alert",
          description: "My cognitive link is weak. Retrying might help.",
          variant: "destructive"
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([{ role: 'model', content: "Hi! I'm NOVA. How can I guide you today?" }])
    toast({ description: "Conversation history reset." })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden pb-24 md:pb-0">
      <header className="p-4 md:p-8 border-b border-white/5 bg-background/50 backdrop-blur-md z-10">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold font-headline text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Ask <span className="text-primary glow-text-primary">NOVA</span>
            </h2>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="text-[10px] font-bold text-success uppercase tracking-wider">High-Resilience mode active</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={clearChat} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <ScrollArea className="flex-1 p-4 md:p-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {messages.length === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(undefined, topic.query)}
                  className="p-4 rounded-2xl glass-card border-primary/10 hover:border-primary/40 hover:bg-primary/5 transition-all text-left group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Zap className="w-4 h-4 text-primary" />
                    <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                  </div>
                  <p className="text-sm font-bold text-white mb-1">{topic.label}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Instant Mode</p>
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <div 
              key={i} 
              className={cn(
                "flex items-start gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg",
                m.role === 'user' ? "bg-secondary text-white" : "bg-primary text-background"
              )}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className="flex flex-col gap-2 max-w-[85%]">
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed",
                  m.role === 'user' 
                    ? "bg-secondary/10 border border-secondary/20 text-white rounded-tr-none shadow-sm" 
                    : "glass-card text-muted-foreground rounded-tl-none whitespace-pre-wrap shadow-sm"
                )}>
                  {m.content}
                </div>
                {m.action && (
                  <Button asChild className="self-start bg-primary text-background hover:bg-primary/90 font-bold rounded-xl h-9 px-4 shadow-lg">
                    <Link href={m.action.href}>
                      {m.action.label} <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-start gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="p-4 rounded-2xl glass-card text-muted-foreground rounded-tl-none flex items-center gap-2 border-primary/20 bg-primary/5">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                NOVA is resolving traffic limits...
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <footer className="p-4 md:p-8 bg-background/50 backdrop-blur-md border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSend} className="relative mb-4">
            <Input 
              placeholder="Ask anything... (Local-First Intelligence Active)" 
              className="pr-12 py-6 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-primary h-14"
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-background hover:bg-primary/90 rounded-xl w-10 h-10 shadow-xl"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ShieldCheck className="w-3 h-3 text-success" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-success/80">
                High-Resilience AI Architecture | Local-First Mode
              </p>
            </div>
            <p className="hidden sm:block text-[9px] text-muted-foreground/50 font-bold tracking-tighter uppercase tracking-widest">GradNova Intelligence V3</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
