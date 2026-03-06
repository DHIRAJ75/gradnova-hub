"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Calculator as CalcIcon, Lightbulb } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface Subject {
  id: string
  name: string
  credits: number
  gradePoint: number
}

const GRADE_POINTS = [
  { label: "O (10) - Outstanding", value: 10 },
  { label: "A+ (9) - Excellent", value: 9 },
  { label: "A (8) - Very Good", value: 8 },
  { label: "B+ (7) - Good", value: 7 },
  { label: "B (6) - Above Average", value: 6 },
  { label: "C (5) - Average", value: 5 },
  { label: "P (4) - Pass", value: 4 },
  { label: "E (1) - Poor", value: 1 },
  { label: "F (0) - Fail", value: 0 },
]

export default function Calculators() {
  const { toast } = useToast()
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: "1", name: "Subject 1", credits: 4, gradePoint: 10 },
  ])
  const [sgpaResult, setSgpaResult] = useState<number | null>(null)

  const [semesters, setSemesters] = useState<{ id: string; sgpa: number; credits: number }[]>([
    { id: "1", sgpa: 9.0, credits: 24 },
  ])
  const [cgpaResult, setCgpaResult] = useState<number | null>(null)

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now().toString(), name: `Subject ${subjects.length + 1}`, credits: 3, gradePoint: 0 }])
  }

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id))
  }

  const updateSubject = (id: string, field: keyof Subject, value: string | number) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const calculateSGPA = () => {
    let totalCredits = 0
    let totalPoints = 0
    subjects.forEach(s => {
      totalCredits += Number(s.credits)
      totalPoints += Number(s.credits) * Number(s.gradePoint)
    })
    const res = totalCredits > 0 ? totalPoints / totalCredits : 0
    setSgpaResult(parseFloat(res.toFixed(2)))
    toast({
      title: "SGPA Calculated",
      description: `Your SGPA for this semester is ${res.toFixed(2)}`,
    })
  }

  const addSemester = () => {
    setSemesters([...semesters, { id: Date.now().toString(), sgpa: 0, credits: 24 }])
  }

  const removeSemester = (id: string) => {
    setSemesters(semesters.filter(sem => sem.id !== id))
  }

  const updateSemester = (id: string, field: 'sgpa' | 'credits', value: number) => {
    setSemesters(semesters.map(sem => sem.id === id ? { ...sem, [field]: value } : sem))
  }

  const calculateCGPA = () => {
    let totalCredits = 0
    let totalSgpaCredits = 0
    semesters.forEach(sem => {
      totalCredits += Number(sem.credits)
      totalSgpaCredits += Number(sem.sgpa) * Number(sem.credits)
    })
    const res = totalCredits > 0 ? totalSgpaCredits / totalCredits : 0
    setCgpaResult(parseFloat(res.toFixed(2)))
    toast({
      title: "CGPA Calculated",
      description: `Your overall CGPA is ${res.toFixed(2)}`,
    })
  }

  const getFeedback = (score: number | null) => {
    if (score === null) return { 
      label: "Pending", 
      color: "border-muted text-muted-foreground", 
      suggestion: "Enter your grades to see personalized feedback and suggestions." 
    };
    if (score >= 9.0) return { 
      label: "Outstanding (Distinction)", 
      color: "border-success text-success", 
      suggestion: "Phenomenal performance! You're setting the gold standard. Maintain this consistency to excel in high-tier career paths." 
    };
    if (score >= 8.0) return { 
      label: "Excellent", 
      color: "border-primary text-primary", 
      suggestion: "Impressive work! You're very close to top-tier honors. Focusing slightly more on high-credit subjects could push you into the distinction bracket." 
    };
    if (score >= 7.0) return { 
      label: "First Class", 
      color: "border-secondary text-secondary", 
      suggestion: "Strong performance. You have a solid grasp of your subjects. Aim for 8+ to gain a competitive edge in elite placements." 
    };
    if (score >= 6.0) return { 
      label: "Good Progress", 
      color: "border-warning text-warning", 
      suggestion: "On the right track. Try to identify specific subjects where you can score higher to boost your overall average next term." 
    };
    if (score >= 5.0) return { 
      label: "Average Progress", 
      color: "border-orange-500 text-orange-500 bg-orange-500/5", 
      suggestion: "Fair performance. You might want to revise your study plan and allocate more time to complex concepts to improve your standing." 
    };
    return { 
      label: "Needs Improvement", 
      color: "border-destructive text-destructive bg-destructive/5", 
      suggestion: "Don't be discouraged. Focus on strengthening your fundamentals and managing your study time more effectively for a strong comeback." 
    };
  };

  const sgpaFeedback = getFeedback(sgpaResult);
  const cgpaFeedback = getFeedback(cgpaResult);

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10">
        <h2 className="text-3xl font-bold font-headline mb-2 text-white">Academic <span className="text-success">Calculators</span></h2>
        <p className="text-muted-foreground">Track your progress and plan your academic goals with GradNova AI | STUDENT CAREER HUB.</p>
      </header>

      <Tabs defaultValue="sgpa" className="w-full">
        <TabsList className="bg-white/5 border border-white/10 rounded-xl p-1 mb-8">
          <TabsTrigger value="sgpa" className="rounded-lg data-[state=active]:bg-success data-[state=active]:text-background font-bold px-8">SGPA Calculator</TabsTrigger>
          <TabsTrigger value="cgpa" className="rounded-lg data-[state=active]:bg-success data-[state=active]:text-background font-bold px-8">CGPA Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="sgpa">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {subjects.map((s, i) => (
                <div key={s.id} className="glass-card p-4 rounded-2xl flex flex-wrap gap-4 items-end animate-in fade-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="flex-1 min-w-[150px]">
                    <Label className="text-xs text-muted-foreground uppercase mb-1.5 block">Subject Name</Label>
                    <Input 
                      value={s.name} 
                      onChange={(e) => updateSubject(s.id, 'name', e.target.value)}
                      className="bg-white/5 border-white/10 rounded-lg focus-visible:ring-success"
                    />
                  </div>
                  <div className="w-24">
                    <Label className="text-xs text-muted-foreground uppercase mb-1.5 block">Credits</Label>
                    <Input 
                      type="number"
                      value={s.credits} 
                      onChange={(e) => updateSubject(s.id, 'credits', e.target.value)}
                      className="bg-white/5 border-white/10 rounded-lg focus-visible:ring-success"
                    />
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <Label className="text-xs text-muted-foreground uppercase mb-1.5 block">Grade Point (0-10)</Label>
                    <Select 
                      value={s.gradePoint.toString()} 
                      onValueChange={(val) => updateSubject(s.id, 'gradePoint', parseInt(val))}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 rounded-lg focus-visible:ring-success">
                        <SelectValue placeholder="Grade" />
                      </SelectTrigger>
                      <SelectContent>
                        {GRADE_POINTS.map((gp) => (
                          <SelectItem key={gp.value} value={gp.value.toString()}>
                            {gp.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeSubject(s.id)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive h-10 w-10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <div className="flex gap-4 mt-6">
                <Button onClick={addSubject} variant="outline" className="border-success/30 text-success hover:bg-success/10 rounded-xl">
                  <Plus className="w-4 h-4 mr-2" /> Add Subject
                </Button>
                <Button onClick={calculateSGPA} className="bg-success text-background hover:bg-success/90 rounded-xl font-bold flex-1">
                  <CalcIcon className="w-4 h-4 mr-2" /> Calculate SGPA
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="glass-card border-success/20 bg-success/5 sticky top-8">
                <CardHeader>
                  <CardTitle className="text-success flex items-center gap-2">
                    <CalcIcon className="w-5 h-5" /> Results
                  </CardTitle>
                  <CardDescription>Estimated semester performance.</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2 font-bold">Your SGPA</p>
                  <div className="text-7xl font-bold font-headline text-white mb-6">
                    {sgpaResult !== null ? sgpaResult : "0.00"}
                  </div>
                  
                  <div className="space-y-6 text-left">
                    <div className="flex justify-center">
                      <Badge variant="outline" className={cn("px-4 py-1 font-bold", sgpaFeedback.color)}>
                        {sgpaFeedback.label}
                      </Badge>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 mb-2 text-primary">
                        <Lightbulb className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">NOVA'S Suggestion</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {sgpaFeedback.suggestion}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="cgpa">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
               {semesters.map((sem, i) => (
                <div key={sem.id} className="glass-card p-4 rounded-2xl flex flex-wrap gap-4 items-end animate-in fade-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="flex-1">
                    <p className="font-bold font-headline">Semester {i + 1}</p>
                  </div>
                  <div className="w-32">
                    <Label className="text-xs text-muted-foreground uppercase mb-1.5 block">SGPA</Label>
                    <Input 
                      type="number"
                      step="0.01"
                      value={sem.sgpa} 
                      onChange={(e) => updateSemester(sem.id, 'sgpa', parseFloat(e.target.value))}
                      className="bg-white/5 border-white/10 rounded-lg focus-visible:ring-success"
                    />
                  </div>
                  <div className="w-32">
                    <Label className="text-xs text-muted-foreground uppercase mb-1.5 block">Credits</Label>
                    <Input 
                      type="number"
                      value={sem.credits} 
                      onChange={(e) => updateSemester(sem.id, 'credits', parseFloat(e.target.value))}
                      className="bg-white/5 border-white/10 rounded-lg focus-visible:ring-success"
                    />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeSemester(sem.id)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive h-10 w-10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <div className="flex gap-4 mt-6">
                <Button onClick={addSemester} variant="outline" className="border-success/30 text-success hover:bg-success/10 rounded-xl">
                  <Plus className="w-4 h-4 mr-2" /> Add Semester
                </Button>
                <Button onClick={calculateCGPA} className="bg-success text-background hover:bg-success/90 rounded-xl font-bold flex-1">
                  <CalcIcon className="w-4 h-4 mr-2" /> Calculate CGPA
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="glass-card border-success/20 bg-success/5 sticky top-8">
                <CardHeader>
                  <CardTitle className="text-success flex items-center gap-2">
                    <CalcIcon className="w-5 h-5" /> Overall Results
                  </CardTitle>
                  <CardDescription>Your cumulative performance.</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2 font-bold">Your CGPA</p>
                  <div className="text-7xl font-bold font-headline text-white mb-6">
                    {cgpaResult !== null ? cgpaResult : "0.00"}
                  </div>

                  <div className="space-y-6 text-left">
                    <div className="flex flex-col items-center gap-2">
                      <Badge variant="outline" className={cn("px-4 py-1 font-bold", cgpaFeedback.color)}>
                        {cgpaFeedback.label}
                      </Badge>
                      <Badge variant="outline" className="border-white/10 text-[10px] text-muted-foreground">Total Credits: {semesters.reduce((acc, curr) => acc + Number(curr.credits), 0)}</Badge>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 mb-2 text-primary">
                        <Lightbulb className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Strategic Recommendation</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cgpaFeedback.suggestion}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  )
}
