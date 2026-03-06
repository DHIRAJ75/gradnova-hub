
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, ClipboardCheck, ChevronRight, Star, Sparkles, LayoutGrid, List, ArrowLeft, Lightbulb } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import careerData from "@/app/lib/careers.json"
import interviewQuestions from "@/app/lib/interview-questions.json"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function MockInterview() {
  const { toast } = useToast()
  const [career, setCareer] = useState("")
  const [focusedQuestion, setFocusedQuestion] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const questions = useMemo(() => {
    if (!career) return []
    return (interviewQuestions.questions as any)[career] || []
  }, [career])

  const handleFocusQuestion = (q: string) => {
    setFocusedQuestion(q)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNextQuestion = () => {
    const currentIndex = questions.indexOf(focusedQuestion || "")
    const nextIndex = (currentIndex + 1) % questions.length
    setFocusedQuestion(questions[nextIndex])
  }

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline mb-2 text-white">Interview <span className="text-secondary glow-text-secondary">Question Bank</span></h2>
          <p className="text-muted-foreground">Access 100+ high-impact real-world questions curated by industry experts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={career} onValueChange={(val) => { setCareer(val); setFocusedQuestion(null); }}>
            <SelectTrigger className="w-full md:w-[280px] bg-white/5 border-white/10 rounded-xl focus:ring-secondary h-11 text-white">
              <SelectValue placeholder="Select a career path..." />
            </SelectTrigger>
            <SelectContent className="bg-card border-white/10 max-h-[300px]">
              {careerData.categories.map((category) => (
                <SelectGroup key={category.categoryName}>
                  <SelectLabel className="text-secondary font-bold uppercase text-[10px] tracking-widest mt-2 px-2">{category.categoryName}</SelectLabel>
                  {category.careers.map((c) => (
                    <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      {focusedQuestion ? (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button 
            variant="ghost" 
            onClick={() => setFocusedQuestion(null)}
            className="text-muted-foreground hover:text-white mb-2 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" /> Back to Bank
          </Button>

          <Card className="glass-card border-secondary/30 bg-secondary/5 overflow-hidden rounded-3xl">
            <CardHeader className="border-b border-white/5 pb-8">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="outline" className="border-secondary/30 text-secondary uppercase tracking-widest font-bold px-3 py-1">Focus Mode</Badge>
                <Badge variant="secondary" className="bg-white/5 text-muted-foreground border-none">{career}</Badge>
              </div>
              <h3 className="text-3xl font-bold font-headline text-white leading-tight">
                {focusedQuestion}
              </h3>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <Lightbulb className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Strategy Tip</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Use the <strong>STAR</strong> method (Situation, Task, Action, Result) for this behavioral question. Be specific about your individual contribution.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-secondary">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">NOVA's Insight</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Interviewers asking this want to gauge your <strong>problem-solving framework</strong>. It's less about the 'right' answer and more about your logic.
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4">
                <p className="text-xs text-muted-foreground italic">Self-reflect on your answer before moving to the next challenge.</p>
                <Button onClick={handleNextQuestion} className="bg-secondary text-white hover:bg-secondary/90 rounded-xl px-8 font-bold shadow-lg">
                  Next Question <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {!career ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <BookOpen className="w-10 h-10 text-muted-foreground/30" />
              </div>
              <div className="max-w-md">
                <h3 className="text-xl font-bold text-white mb-2">Ready to start practicing?</h3>
                <p className="text-muted-foreground mb-8">Select a career path from the dropdown above to unlock 25+ real-world interview questions tailored to that role.</p>
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in duration-500">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Badge className="bg-secondary/20 text-secondary border-none px-4 py-1">{questions.length} Questions Available</Badge>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">{career}</p>
                </div>
                <div className="flex border border-white/10 rounded-lg p-1">
                  <Button 
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-8 w-8 rounded-md" 
                    onClick={() => setViewMode('grid')}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-8 w-8 rounded-md" 
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className={cn(
                "grid gap-4",
                viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
              )}>
                {questions.map((q: string, i: number) => (
                  <Card 
                    key={i} 
                    className="glass-card hover:border-secondary/40 transition-all cursor-pointer group flex flex-col"
                    onClick={() => handleFocusQuestion(q)}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest">Question #{i + 1}</span>
                        <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-secondary/10 transition-colors">
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary" />
                        </div>
                      </div>
                      <CardTitle className="text-sm font-bold text-white group-hover:text-secondary transition-colors line-clamp-3 leading-relaxed">
                        {q}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="mt-auto pt-0">
                      <div className="flex items-center gap-2">
                         <Star className="w-3 h-3 text-secondary" />
                         <span className="text-[9px] font-bold uppercase text-muted-foreground">Expert Recommended</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {career && !focusedQuestion && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-primary/5 border-primary/10 p-6 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Mastering Behavioral Questions</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Focus on your specific actions. Avoid saying 'we' and instead explain 'I did X which resulted in Y'. Numbers and metrics make your answers 3x more memorable.
                </p>
              </div>
            </div>
          </Card>
          <Card className="bg-secondary/5 border-secondary/10 p-6 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Preparation is Key</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Don't just read these questions. Say your answers out loud. Recording yourself on your phone is the fastest way to spot and fix verbal fillers like 'um' and 'uh'.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </main>
  )
}
