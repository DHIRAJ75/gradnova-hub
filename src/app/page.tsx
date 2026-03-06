"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Rocket, Calculator, Search, FileText, ChevronRight, TrendingUp, Star, Award, Zap, Mic2 } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const stats = [
    { label: "Active Careers", value: "200+", icon: Search, color: "text-primary" },
    { label: "Roadmaps Gen", value: "1.2k", icon: Rocket, color: "text-secondary" },
    { label: "Trust Score", value: "98%", icon: Award, color: "text-success" },
  ]

  const quickTools = [
    { title: "Career Trends", desc: "Predict future high-growth careers and market shifts.", icon: Zap, href: "/radar", color: "bg-primary" },
    { title: "AI Mock Interview", desc: "Real-time technical practice and coaching feedback.", icon: Mic2, href: "/interview", color: "bg-secondary" },
    { title: "Academic Calc", desc: "Calculate your SGPA and CGPA with F-O grade support.", icon: Calculator, href: "/calculators", color: "bg-success" },
  ]

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10 flex items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headline mb-2 text-white">Welcome, <span className="text-primary glow-text-primary">Scholar</span></h2>
          <p className="text-muted-foreground font-semibold tracking-wide text-xs uppercase opacity-80">STUDENT CAREER HUB</p>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl flex items-center gap-4 group hover:border-primary/30 transition-all duration-300 cursor-default">
            <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
              <p className="text-2xl font-bold font-headline">{stat.value}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold font-headline text-white">Futuristic Tools</h3>
          <Link href="/radar" className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
            View all features <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickTools.map((tool, i) => (
            <Card key={i} className="glass-card overflow-hidden group hover:border-white/10 transition-all duration-300">
              <CardHeader className="relative pb-4">
                <div className={`w-12 h-12 ${tool.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <tool.icon className="w-6 h-6 text-background" />
                </div>
                <CardTitle className="text-lg text-white group-hover:text-primary transition-colors">{tool.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{tool.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full border-white/5 hover:bg-white/5 hover:text-white rounded-xl">
                  <Link href={tool.href}>Launch Feature</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-xl font-bold font-headline mb-4 flex items-center gap-2 text-white">
            <TrendingUp className="w-5 h-5 text-secondary" />
            Career Trends
          </h3>
          <div className="space-y-4">
            {[
              { name: "AI Prompt Engineer", category: "Technology", growth: "+450%" },
              { name: "Data Analyst", category: "Technology", growth: "+120%" },
              { name: "UX/UI Designer", category: "Creative", growth: "+85%" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-secondary/20 text-secondary border-none">{item.growth}</Badge>
              </div>
            ))}
          </div>
          <Button variant="ghost" asChild className="w-full mt-4 text-primary hover:bg-primary/10">
            <Link href="/careers">Explore All Careers</Link>
          </Button>
        </div>

        <div className="glass-card p-6 rounded-2xl border-primary/20 bg-primary/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 -rotate-12 transition-transform group-hover:scale-110 group-hover:-rotate-6 duration-500">
            <Rocket className="w-32 h-32 text-primary" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold font-headline mb-2 text-white">Advanced Career Intelligence</h3>
            <p className="text-muted-foreground mb-6 max-w-xs">
              Get precision roadmaps with real-time industry insights and global salary data.
            </p>
            <Button asChild className="bg-primary text-background hover:bg-primary/90 rounded-xl px-6 font-bold shadow-[0_0_20px_rgba(0,245,255,0.4)]">
              <Link href="/roadmap">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
