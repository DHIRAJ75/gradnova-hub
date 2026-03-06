"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Sparkles, Loader2, Plus, Trash2, CheckCircle2, Copy, ArrowRight } from "lucide-react"
import { generateResumeContent, type AIResumeContentGenerationOutput } from "@/ai/flows/ai-resume-content-generation-flow"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

export default function ResumeAssistant() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AIResumeContentGenerationOutput | null>(null)
  const [formData, setFormData] = useState({
    targetCareer: "",
    experiences: ["Developed a web app for student productivity"],
    achievements: ["Won 1st place in regional hackathon"]
  })

  const addItem = (field: 'experiences' | 'achievements') => {
    setFormData({ ...formData, [field]: [...formData[field], ""] })
  }

  const updateItem = (field: 'experiences' | 'achievements', index: number, value: string) => {
    const newList = [...formData[field]]
    newList[index] = value
    setFormData({ ...formData, [field]: newList })
  }

  const removeItem = (field: 'experiences' | 'achievements', index: number) => {
    setFormData({ ...formData, [field]: formData[field].filter((_, i) => i !== index) })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const resume = await generateResumeContent(formData)
      setResult(resume)
    } catch (error: any) {
      const errorMsg = error?.message || "";
      const isQuotaError = errorMsg.includes("QUOTA_EXCEEDED") || errorMsg.includes("429");

      if (isQuotaError) {
        toast({
          title: "Service Busy",
          description: "NOVA is busy tailoring other resumes. Please try again in about 30 seconds.",
          variant: "destructive"
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to generate resume content. Please check your connection and try again.",
          variant: "destructive"
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: "Content copied to clipboard."
    })
  }

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10">
        <h2 className="text-3xl font-bold font-headline mb-2 text-white">AI Resume <span className="text-secondary glow-text-secondary">Assistant</span></h2>
        <p className="text-muted-foreground">Tailor your profile for the job you want with professional AI content.</p>
      </header>

      {!result ? (
        <div className="max-w-3xl mx-auto">
          <Card className="glass-card border-secondary/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                Experience Input
              </CardTitle>
              <CardDescription>Provide details about your target role and achievements.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <Label className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Target Career</Label>
                  <Input 
                    placeholder="e.g. Junior Web Developer, Product Manager Intern"
                    className="bg-white/5 border-white/10 rounded-xl focus-visible:ring-secondary"
                    value={formData.targetCareer}
                    onChange={e => setFormData({ ...formData, targetCareer: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Key Experiences</Label>
                    <Button type="button" variant="ghost" size="sm" onClick={() => addItem('experiences')} className="text-secondary hover:bg-secondary/10">
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </div>
                  {formData.experiences.map((exp, i) => (
                    <div key={i} className="flex gap-2">
                      <Input 
                        value={exp}
                        onChange={e => updateItem('experiences', i, e.target.value)}
                        placeholder="Brief description of project or job..."
                        className="bg-white/5 border-white/10 rounded-xl focus-visible:ring-secondary"
                      />
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeItem('experiences', i)} className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Significant Achievements</Label>
                    <Button type="button" variant="ghost" size="sm" onClick={() => addItem('achievements')} className="text-secondary hover:bg-secondary/10">
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </div>
                  {formData.achievements.map((ach, i) => (
                    <div key={i} className="flex gap-2">
                      <Input 
                        value={ach}
                        onChange={e => updateItem('achievements', i, e.target.value)}
                        placeholder="e.g. Increased conversion by 10%..."
                        className="bg-white/5 border-white/10 rounded-xl focus-visible:ring-secondary"
                      />
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeItem('achievements', i)} className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-secondary text-white hover:bg-secondary/90 rounded-xl font-bold h-12 shadow-[0_0_20px_rgba(138,43,226,0.3)]"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> NOVA is tailoring...</>
                  ) : (
                    <><Sparkles className="w-4 h-4 mr-2" /> Generate Professional Content</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-6">
            <Card className="glass-card border-white/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg text-white">Professional Summary</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => copyToClipboard(result.professionalSummary)}><Copy className="w-4 h-4" /></Button>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed italic">"{result.professionalSummary}"</p>
              </CardContent>
            </Card>

            <Card className="glass-card border-white/5">
              <CardHeader>
                <CardTitle className="text-lg text-white">Extracted Key Skills</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {result.keySkills.map((skill, i) => (
                  <Badge key={i} className="bg-secondary/20 text-secondary border-none px-3 py-1">{skill}</Badge>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="glass-card border-secondary/20 bg-secondary/5">
              <CardHeader>
                <CardTitle className="text-xl font-headline text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  Impactful Bullet Points
                </CardTitle>
                <CardDescription>Tailored for: {formData.targetCareer}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.resumeBulletPoints.map((bp, i) => (
                  <div key={i} className="p-4 rounded-xl bg-background/50 border border-white/5 hover:border-secondary/30 transition-all cursor-pointer group" onClick={() => copyToClipboard(bp)}>
                    <div className="flex items-start gap-3">
                      <ArrowRight className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground group-hover:text-white transition-colors">{bp}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Button onClick={() => setResult(null)} variant="outline" className="w-full border-white/10 hover:bg-white/5 rounded-xl">
              Edit & Refine
            </Button>
          </div>
        </div>
      )}
    </main>
  )
}
