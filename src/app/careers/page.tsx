
"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Filter, TrendingUp, Briefcase, Zap } from "lucide-react"
import careerData from "@/app/lib/careers.json"
import Link from "next/link"

export default function CareerExplorer() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = useMemo(() => ["All", ...careerData.categories.map(c => c.categoryName)], [])
  
  const allCareers = useMemo(() => 
    careerData.categories.flatMap(cat => cat.careers.map(c => ({ ...c, categoryName: cat.categoryName }))), 
  [])
  
  const filteredCareers = useMemo(() => {
    return allCareers.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.overview.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = selectedCategory === "All" || c.categoryName === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategory, allCareers])

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold font-headline mb-2 text-white">Career <span className="text-primary glow-text-primary">Explorer</span></h2>
          <p className="text-muted-foreground">Discover {allCareers.length}+ structured paths to your future.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search 200+ careers..." 
              className="pl-10 bg-white/5 border-white/10 rounded-xl focus-visible:ring-primary"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 rounded-xl">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              selectedCategory === cat 
              ? "bg-primary text-background shadow-[0_0_15px_rgba(0,245,255,0.3)]" 
              : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCareers.map((career, i) => (
          <div 
            key={career.id} 
            className="glass-card p-6 rounded-2xl group hover:border-primary/30 transition-all duration-300 animate-in fade-in zoom-in-95"
            style={{ animationDelay: `${i * 10}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <Badge variant="outline" className="text-[10px] border-primary/20 text-primary uppercase font-bold tracking-widest">{career.difficulty}</Badge>
            </div>
            <h3 className="text-xl font-bold font-headline mb-2 text-white group-hover:text-primary transition-colors">{career.name}</h3>
            <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{career.overview}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-2 rounded-xl bg-white/5">
                <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Avg Salary (IN)</p>
                <p className="text-xs font-bold text-white">{career.salaryIndia}</p>
              </div>
              <div className="p-2 rounded-xl bg-white/5">
                <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">Global Range</p>
                <p className="text-xs font-bold text-white">{career.salaryGlobal}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-xs font-bold text-success">{career.futureScopeScore}/10</span>
              </div>
              <Button size="sm" asChild className="bg-primary/10 text-primary hover:bg-primary hover:text-background rounded-lg text-xs font-bold border-none transition-all">
                <Link href={`/roadmap?target=${encodeURIComponent(career.name)}`}>Generate Roadmap</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-20">
          <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground">No careers found matching your search criteria.</p>
        </div>
      )}
    </main>
  )
}
