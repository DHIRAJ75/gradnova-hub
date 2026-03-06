
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { TrendingUp, TrendingDown, Zap, ShieldAlert, Loader2, Sparkles, Globe, Search, Target, AlertTriangle, Cpu, ShieldCheck } from "lucide-react"
import { generateCareerRadar, type AICareerRadarOutput } from "@/ai/flows/ai-career-radar-flow"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function CareerRadar() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [data, setData] = useState<AICareerRadarOutput | null>(null)
  const [specificCareer, setSpecificCareer] = useState("")

  const fetchRadar = async (career?: string) => {
    if (career) setSearching(true)
    else setLoading(true)
    
    try {
      const result = await generateCareerRadar({ specificCareer: career })
      setData(result)
      if (career) {
        toast({
          title: "Analysis Complete",
          description: `NOVA has finished the predictive analysis for ${career}.`
        })
      }
    } catch (error: any) {
      const isQuota = error?.message?.includes('QUOTA_EXCEEDED')
      toast({
        title: isQuota ? "System Saturated" : "Analysis Offline",
        description: isQuota 
          ? "NOVA is processing a high volume of market data. Automatic retry active." 
          : "The predictive engine is temporarily unavailable.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
      setSearching(false)
    }
  }

  useEffect(() => {
    fetchRadar()
  }, [])

  const handleSpecificSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!specificCareer.trim() || searching) return
    fetchRadar(specificCareer)
  }

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-primary animate-spin opacity-20" />
          <Cpu className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-headline font-bold text-white">Aggregating Global Data...</h3>
          <p className="text-muted-foreground animate-pulse max-w-xs mx-auto">NOVA is applying ML models to predict future market shifts.</p>
        </div>
      </div>
    )
  }

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="outline" className="border-primary/50 text-primary font-bold px-3 uppercase tracking-widest text-[10px] bg-primary/5">Elite Intelligence Core</Badge>
            <h2 className="text-3xl font-bold font-headline text-white">Career <span className="text-primary glow-text-primary">Trends</span></h2>
          </div>
          <p className="text-muted-foreground">Predictive analysis for the next 5 years of the global job market.</p>
        </div>
        <div className="flex items-center gap-2 text-success">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">High-Resilience Active</span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Specific Career Search */}
        <section className="glass-card p-6 rounded-3xl border-primary/20 bg-primary/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12 group-hover:rotate-0 transition-transform duration-700">
            <Target className="w-32 h-32 text-primary" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-headline text-white">Predictive Deep-Dive</h3>
            </div>
            <form onSubmit={handleSpecificSearch} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Analyze a career path (e.g. AI Ethicist, Bio-Informatician)..." 
                  className="pl-10 bg-white/5 border-white/10 rounded-xl focus-visible:ring-primary h-12"
                  value={specificCareer}
                  onChange={(e) => setSpecificCareer(e.target.value)}
                  disabled={searching}
                />
              </div>
              <Button 
                type="submit" 
                disabled={searching || !specificCareer.trim()}
                className="bg-primary text-background hover:bg-primary/90 rounded-xl px-10 h-12 font-bold transition-all shadow-lg"
              >
                {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : "Run ML Model"}
              </Button>
            </form>
          </div>
        </section>

        {/* Specific Career Result */}
        {data?.specificCareerAnalysis && (
          <section className="animate-in fade-in slide-in-from-top-4 duration-500">
            <Card className="glass-card border-primary/40 bg-primary/10 overflow-hidden rounded-3xl">
              <CardHeader className="border-b border-white/5 p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-3xl text-white font-headline mb-2">{data.specificCareerAnalysis.name}</CardTitle>
                    <CardDescription className="text-primary/70 font-bold uppercase text-[10px] tracking-widest">Targeted Forecast Analysis</CardDescription>
                  </div>
                  <Badge className={cn(
                    "font-bold text-sm px-4 py-1 rounded-lg",
                    data.specificCareerAnalysis.demandLevel === 'Low' && "bg-destructive/20 text-destructive",
                    data.specificCareerAnalysis.demandLevel === 'Moderate' && "bg-warning/20 text-warning",
                    data.specificCareerAnalysis.demandLevel === 'High' && "bg-success/20 text-success",
                    data.specificCareerAnalysis.demandLevel === 'Extreme' && "bg-primary text-background shadow-[0_0_15px_rgba(0,245,255,0.5)]"
                  )}>
                    Demand: {data.specificCareerAnalysis.demandLevel}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-primary mb-3 tracking-widest flex items-center gap-2">
                        <Sparkles className="w-3 h-3" /> 5-Year Intelligence Forecast
                      </p>
                      <p className="text-xl text-white/90 leading-relaxed font-medium">
                        {data.specificCareerAnalysis.forecast}
                      </p>
                    </div>
                    {data.specificCareerAnalysis.keySkillsToAcquire && (
                      <div className="space-y-3">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Critical Skills for Resilience</p>
                        <div className="flex flex-wrap gap-2">
                          {data.specificCareerAnalysis.keySkillsToAcquire.map((skill, i) => (
                            <Badge key={i} variant="secondary" className="bg-white/5 text-white border-white/10">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white/5 border border-white/5 text-center group">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Growth Forecast</p>
                    <div className="text-5xl font-bold font-headline text-primary mb-3 group-hover:scale-110 transition-transform">
                      {data.specificCareerAnalysis.growthPercentage}
                    </div>
                    <div className="flex items-center gap-1 text-success font-bold text-xs">
                      <TrendingUp className="w-4 h-4" /> Market Momentum
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold text-primary mb-4 tracking-widest">Strategic Roadmap Recommendations</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.specificCareerAnalysis.recommendations.map((rec, i) => (
                      <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-primary">{i + 1}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {data && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <section className="glass-card p-8 rounded-3xl border-white/5 bg-white/5 relative overflow-hidden">
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold font-headline text-white">Global Market Intelligence Summary</h3>
                </div>
                <p className="text-white/80 leading-relaxed italic text-lg lg:text-xl font-medium">"{data.globalSummary}"</p>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-success/10 text-success">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-bold font-headline text-success">Emerging & Scaling</h4>
                </div>
                <div className="grid gap-6">
                  {data.emergingCareers.map((career, i) => (
                    <Card key={i} className="glass-card border-success/20 hover:border-success/40 transition-all group overflow-hidden rounded-2xl">
                      <CardHeader className="relative pb-2">
                        <div className="absolute top-4 right-4 text-success font-bold text-2xl group-hover:scale-110 transition-transform">
                          {career.growthPercentage}
                        </div>
                        <CardTitle className="text-white text-xl pr-16">{career.name}</CardTitle>
                        <CardDescription className="text-success/80 font-bold uppercase text-[9px] tracking-widest">Growth Forecast</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <p className="text-sm text-muted-foreground leading-relaxed">{career.description}</p>
                        
                        {career.requiredSkills && (
                          <div className="space-y-2">
                            <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-tighter">High-Impact Skills</p>
                            <div className="flex flex-wrap gap-1.5">
                              {career.requiredSkills.map((s, idx) => (
                                <Badge key={idx} variant="outline" className="bg-success/5 border-success/20 text-success text-[10px]">{s}</Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="space-y-2 pt-2 border-t border-white/5">
                          <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-tighter">Growth Drivers</p>
                          <div className="flex flex-wrap gap-1.5">
                            {career.reasons.map((r, idx) => (
                              <Badge key={idx} variant="outline" className="bg-white/5 border-white/10 text-muted-foreground text-[10px]">{r}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                    <TrendingDown className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-bold font-headline text-destructive">Declining / Disrupting</h4>
                </div>
                <div className="grid gap-6">
                  {data.decliningCareers.map((career, i) => (
                    <Card key={i} className="glass-card border-destructive/20 hover:border-destructive/40 transition-all group overflow-hidden rounded-2xl">
                      <CardHeader className="relative pb-2">
                        <div className="absolute top-4 right-4 text-destructive font-bold text-2xl group-hover:scale-110 transition-transform">
                          {career.growthPercentage}
                        </div>
                        <CardTitle className="text-white text-xl pr-16">{career.name}</CardTitle>
                        <CardDescription className="text-destructive/80 font-bold uppercase text-[9px] tracking-widest">Impact Forecast</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <p className="text-sm text-muted-foreground leading-relaxed">{career.description}</p>
                        
                        {career.automationRisk && (
                          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-3">
                            <ShieldAlert className="w-4 h-4 text-destructive" />
                            <div>
                              <p className="text-[9px] uppercase font-bold text-destructive/80">Automation Risk Index</p>
                              <p className="text-xs font-bold text-white">{career.automationRisk}</p>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2 pt-2 border-t border-white/5">
                          <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-tighter">Market Disruption Drivers</p>
                          <div className="flex flex-wrap gap-1.5">
                            {career.reasons.map((r, idx) => (
                              <Badge key={idx} variant="outline" className="bg-white/5 border-white/10 text-muted-foreground text-[10px]">{r}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center py-12">
              <Button onClick={() => fetchRadar()} variant="outline" className="border-primary/20 hover:bg-primary/10 text-primary rounded-2xl px-12 h-14 font-bold shadow-xl">
                <Zap className="w-5 h-5 mr-3" /> Refresh Global Intelligence
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
