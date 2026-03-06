"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Rocket, Sparkles, Calendar, Target, Award, Loader2 } from "lucide-react"
import { generateAiCareerRoadmap, type AICareerRoadmapOutput } from "@/ai/flows/ai-career-roadmap-generation-flow"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import careerData from "@/app/lib/careers.json"

function RoadmapContent() {
  const { toast } = useToast()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AICareerRoadmapOutput | null>(null)
  const [formData, setFormData] = useState({
    desiredCareerPath: "",
    currentSkills: "",
    academicStanding: ""
  })

  useEffect(() => {
    const target = searchParams.get("target")
    if (target) {
      setFormData(prev => ({ ...prev, desiredCareerPath: target }))
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const roadmap = await generateAiCareerRoadmap(formData)
      setResult(roadmap)
    } catch (error: any) {
      const errorMsg = error?.message || "";
      const isQuotaError = errorMsg.includes("QUOTA_EXCEEDED") || errorMsg.includes("429");

      if (isQuotaError) {
        toast({
          title: "Service Busy",
          description: "NOVA is experiencing high traffic. Please wait about 30 seconds and try again.",
          variant: "destructive"
        })
      } else {
        toast({
          title: "Generation Failed",
          description: "Could not create your roadmap. Please check your inputs and try again.",
          variant: "destructive"
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10">
        <h2 className="text-3xl font-bold font-headline mb-2 text-white">AI Career <span className="text-primary glow-text-primary">Roadmap</span></h2>
        <p className="text-muted-foreground">Personalized, step-by-step guidance for your career journey.</p>
      </header>

      {!result ? (
        <div className="max-w-2xl mx-auto">
          <Card className="glass-card border-primary/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Configure Your Path
              </CardTitle>
              <CardDescription>Tell NOVA about your goals and current status.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-muted-foreground font-bold">What is your dream career?</Label>
                  <Select 
                    value={formData.desiredCareerPath} 
                    onValueChange={(value) => setFormData({ ...formData, desiredCareerPath: value })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-xl focus:ring-primary h-12">
                      <SelectValue placeholder="Select a career path..." />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-white/10 max-h-[300px]">
                      {careerData.categories.map((category) => (
                        <SelectGroup key={category.categoryName}>
                          <SelectLabel className="text-primary font-bold uppercase text-[10px] tracking-widest mt-2">{category.categoryName}</SelectLabel>
                          {category.careers.map((career) => (
                            <SelectItem key={career.id} value={career.name} className="focus:bg-primary/20">
                              {career.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground font-bold">Your current skills</Label>
                  <Textarea 
                    placeholder="e.g. Python, basic statistics, Excel, public speaking"
                    className="bg-white/5 border-white/10 rounded-xl min-h-[100px] focus-visible:ring-primary"
                    value={formData.currentSkills}
                    onChange={e => setFormData({ ...formData, currentSkills: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground font-bold">Academic Standing</Label>
                  <Input 
                    placeholder="e.g. 3rd year Computer Science student, GPA 3.8"
                    className="bg-white/5 border-white/10 rounded-xl focus-visible:ring-primary h-12"
                    value={formData.academicStanding}
                    onChange={e => setFormData({ ...formData, academicStanding: e.target.value })}
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading || !formData.desiredCareerPath}
                  className="w-full bg-primary text-background hover:bg-primary/90 rounded-xl font-bold h-12 shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> NOVA is calculating...</>
                  ) : (
                    <><Rocket className="w-4 h-4 mr-2" /> Generate My Roadmap</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 space-y-6">
              <section className="glass-card p-6 rounded-2xl border-primary/20">
                <h3 className="text-xl font-bold font-headline mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" /> Overview
                </h3>
                <p className="text-muted-foreground leading-relaxed">{result.overview}</p>
              </section>

              <section className="glass-card p-6 rounded-2xl border-primary/20">
                <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" /> Step-by-Step Roadmap
                </h3>
                <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-primary before:to-secondary">
                  {result.roadmap.map((step, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[29px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary glow-primary" />
                      <div className="flex items-center justify-between mb-2">
                         <h4 className="font-bold text-lg text-white">{step.stepTitle}</h4>
                         <Badge variant="outline" className="border-primary/20 text-primary">{step.durationEstimate}</Badge>
                      </div>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="w-full md:w-80 space-y-6">
              <Card className="glass-card border-secondary/30 bg-secondary/5">
                <CardHeader>
                  <CardTitle className="text-lg text-secondary flex items-center gap-2">
                    <Award className="w-5 h-5" /> Skill Matrix
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Essential Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {result.recommendedSkills.map((s, i) => (
                        <Badge key={i} className="bg-secondary/20 text-secondary hover:bg-secondary/30 border-none">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Core Tools</p>
                    <div className="flex flex-wrap gap-2">
                      {result.recommendedTools.map((t, i) => (
                        <Badge key={i} className="bg-white/10 text-white hover:bg-white/20 border-none">{t}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-success/30 bg-success/5">
                <CardHeader>
                  <CardTitle className="text-lg text-success">Growth Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 rounded-xl bg-background/50 border border-success/10 text-center">
                    <p className="text-xs text-muted-foreground uppercase mb-1">Estimated Salary</p>
                    <p className="text-lg font-bold text-white">{result.estimatedSalaryRange}</p>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={() => setResult(null)} variant="outline" className="w-full border-white/10 hover:bg-white/5 rounded-xl">
                Reset & Re-generate
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default function RoadmapGenerator() {
  return (
    <Suspense fallback={<div className="p-8 flex items-center gap-2 text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" /> Loading configuration...</div>}>
      <RoadmapContent />
    </Suspense>
  )
}
