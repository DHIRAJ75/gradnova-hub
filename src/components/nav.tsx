"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Search, Calculator, FileText, Settings, Rocket, MessageCircle, ShieldCheck, Zap, Mic2, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Home", href: "/", icon: LayoutDashboard },
  { label: "AI Chat", href: "/chat", icon: MessageCircle },
  { label: "Careers", href: "/careers", icon: Search },
  { label: "Trends", href: "/radar", icon: Zap },
  { label: "Roadmap", href: "/roadmap", icon: Rocket },
  { label: "Interview", href: "/interview", icon: Mic2 },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Calcs", href: "/calculators", icon: Calculator },
  { label: "Privacy", href: "/privacy", icon: ShieldCheck },
  { label: "Settings", href: "/settings", icon: Settings },
]

export function Nav() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useUser()
  const auth = useAuth()

  const handleSignOut = async () => {
    if (!auth) return
    await signOut(auth)
    router.push("/login")
  }

  const isAuthPage = pathname === "/login" || pathname === "/signup"

  if (isAuthPage) return null;

  return (
    <>
      {/* Top Header Branding (Universal) */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <h1 className="font-headline font-bold text-xl tracking-tight leading-none text-white">
            GradNova <span className="text-primary group-hover:glow-text-primary transition-all">AI</span>
          </h1>
          <p className="text-[10px] text-primary/70 uppercase tracking-widest font-bold mt-0.5">
            STUDENT CAREER HUB
          </p>
        </Link>
        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <User className="w-3.5 h-3.5" />
              </div>
              <p className="text-[10px] font-bold text-white uppercase tracking-wider">{user.displayName || user.email?.split('@')[0]}</p>
            </div>
          )}
          {user && (
            <Button variant="ghost" size="icon" onClick={handleSignOut} className="text-muted-foreground hover:text-destructive h-9 w-9">
              <LogOut className="w-5 h-5" />
            </Button>
          )}
        </div>
      </header>

      {/* Universal Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 px-2 pb-safe md:px-6 md:pb-6">
        <div className="max-w-5xl mx-auto bg-background/80 backdrop-blur-2xl border border-white/10 rounded-2xl flex justify-between items-center p-2 shadow-2xl overflow-x-auto no-scrollbar gap-1 md:gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-300 flex-shrink-0 min-w-[64px]",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-white"
                )}
              >
                <div className={cn(
                  "p-1.5 rounded-lg transition-all",
                  isActive ? "bg-primary/20" : "group-hover:bg-white/5"
                )}>
                  <Icon className={cn(
                    "w-5 h-5",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )} />
                </div>
                <span className="text-[10px] font-bold tracking-tight whitespace-nowrap">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
