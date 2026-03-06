"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, FileText } from "lucide-react"

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "Data Collection",
      icon: Eye,
      content: "GradNova AI is designed with a 'privacy-first' approach. We do not store your personal identity data on our servers. Any information entered into our calculators or career tools is stored locally on your device's browser storage (localStorage)."
    },
    {
      title: "AI Processing",
      icon: Shield,
      content: "When you interact with GENNOVA, our AI assistant, your prompts are processed via secure API endpoints. We do not use your personal conversations to train global models. All requests are anonymized before being sent for processing."
    },
    {
      title: "Local Storage",
      icon: Lock,
      content: "Data like your SGPA/CGPA calculations, resume drafts, and generated roadmaps stay on your device. Clearing your browser cache or using the 'Clear All Data' button in settings will permanently remove this information."
    },
    {
      title: "Third-Party Services",
      icon: FileText,
      content: "We use standard web analytics and AI providers (like Google Genkit) to power our features. These services are governed by their own strict privacy policies and are configured to minimize data retention."
    }
  ]

  return (
    <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
      <header className="mb-10">
        <h2 className="text-3xl font-bold font-headline mb-2 text-white">Privacy <span className="text-primary">Policy</span></h2>
        <p className="text-muted-foreground">How we protect your academic and career data.</p>
      </header>

      <div className="max-w-3xl space-y-6">
        {sections.map((section, i) => (
          <Card key={i} className="glass-card border-white/5 hover:border-primary/20 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <section.icon className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl text-white">{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </CardContent>
          </Card>
        ))}

        <Card className="glass-card border-primary/10 bg-primary/5 p-6">
          <p className="text-sm text-center text-muted-foreground italic">
            Last updated: March 2026. By using GradNova AI | STUDENT CAREER HUB, you agree to the local processing and storage of your data as described above.
          </p>
        </Card>
      </div>
    </main>
  )
}
