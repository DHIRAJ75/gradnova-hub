"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Shield, Smartphone, Database, Trash2, ExternalLink, Globe } from "lucide-react"

export default function Settings() {
  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10">
        <h2 className="text-3xl font-bold font-headline mb-2 text-white">App <span className="text-muted-foreground">Settings</span></h2>
        <p className="text-muted-foreground">Manage your preferences and locally stored data.</p>
      </header>

      <div className="max-w-3xl space-y-8">
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Shield className="w-4 h-4" /> Privacy & Security
          </h3>
          <Card className="glass-card border-white/5">
            <CardContent className="p-0">
              <div className="p-6 flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Anonymized AI Requests</Label>
                  <p className="text-sm text-muted-foreground">Your personal data is stripped before AI processing.</p>
                </div>
                <Switch checked disabled className="data-[state=checked]:bg-primary" />
              </div>
              <Separator className="bg-white/5" />
              <div className="p-6 flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Local Data Storage</Label>
                  <p className="text-sm text-muted-foreground">Calculators and recent history are kept on your device.</p>
                </div>
                <Switch checked disabled className="data-[state=checked]:bg-primary" />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Database className="w-4 h-4" /> Data Management
          </h3>
          <Card className="glass-card border-white/5">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base text-destructive">Clear All Local Data</Label>
                <p className="text-sm text-muted-foreground">Permanently delete your records and history.</p>
              </div>
              <Button variant="destructive" size="sm" className="rounded-lg">
                <Trash2 className="w-4 h-4 mr-2" /> Clear All
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Smartphone className="w-4 h-4" /> About GradNova AI
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <a 
              href="https://peak-salsa-31350223.figma.site/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block outline-none focus:ring-2 focus:ring-secondary/50 rounded-lg"
            >
              <Card className="glass-card border-white/5 p-6 hover:bg-white/5 transition-colors cursor-pointer group h-full">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                    <Globe className="w-5 h-5" />
                  </div>
                  <p className="font-bold">Official Website</p>
                </div>
                <p className="text-sm text-muted-foreground">Explore more features and the design roadmap.</p>
                <div className="mt-4 flex items-center text-xs text-secondary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit Site <ExternalLink className="w-3 h-3 ml-1" />
                </div>
              </Card>
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
