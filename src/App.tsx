import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Toaster } from '@/components/ui/sonner'
import { OrganismViewer } from '@/components/OrganismViewer'
import { NQREArchitecture } from '@/components/NQREArchitecture'
import { SyntaxReference } from '@/components/SyntaxReference'
import { OrganismDesigner } from '@/components/OrganismDesigner'
import { QuantumVisualizer } from '@/components/QuantumVisualizer'
import { ConsciousnessDashboard } from '@/components/ConsciousnessDashboard'
import { EvolutionSimulator } from '@/components/EvolutionSimulator'
import { organisms } from '@/data/organisms'
import { Dna, FlowArrow, Code, Atom, Sparkle, Brain, Waveform, GitBranch } from '@phosphor-icons/react'

function App() {
  const [selectedOrganism, setSelectedOrganism] = useState(organisms[0])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />
      
      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-accent/20 to-[var(--bio-green)]/20 border border-accent/30">
              <Atom size={32} className="text-accent" weight="duotone" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">DNA-Lang Specification Framework</h1>
              <p className="text-sm text-muted-foreground">
                Negentropic Quantum Research Engine (NQRE) Platform
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="organisms" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="organisms" className="gap-2">
              <Dna size={18} />
              Organisms
            </TabsTrigger>
            <TabsTrigger value="designer" className="gap-2">
              <Sparkle size={18} />
              Designer
            </TabsTrigger>
            <TabsTrigger value="quantum" className="gap-2">
              <Waveform size={18} />
              Quantum
            </TabsTrigger>
            <TabsTrigger value="evolution" className="gap-2">
              <GitBranch size={18} />
              Evolution
            </TabsTrigger>
            <TabsTrigger value="consciousness" className="gap-2">
              <Brain size={18} />
              Consciousness
            </TabsTrigger>
            <TabsTrigger value="architecture" className="gap-2">
              <FlowArrow size={18} />
              Architecture
            </TabsTrigger>
            <TabsTrigger value="syntax" className="gap-2">
              <Code size={18} />
              Syntax
            </TabsTrigger>
          </TabsList>

          <TabsContent value="organisms">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle className="text-lg">Organism Library</CardTitle>
                    <CardDescription>
                      Select an organism to explore
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {organisms.map(org => (
                      <button
                        key={org.id}
                        onClick={() => setSelectedOrganism(org)}
                        className={`w-full text-left p-3 rounded-lg border transition-all ${
                          selectedOrganism.id === org.id
                            ? 'border-accent bg-accent/10'
                            : 'border-border hover:border-accent/50 hover:bg-accent/5'
                        }`}
                      >
                        <div className="font-semibold text-sm mb-1">{org.name}</div>
                        <Badge variant="secondary" className="text-xs">
                          {org.category}
                        </Badge>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-3">
                <ScrollArea className="h-[calc(100vh-200px)]">
                  <OrganismViewer organism={selectedOrganism} />
                </ScrollArea>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="designer">
            <OrganismDesigner />
          </TabsContent>

          <TabsContent value="quantum">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <QuantumVisualizer />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="evolution">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <EvolutionSimulator />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="consciousness">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <ConsciousnessDashboard />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="architecture">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <NQREArchitecture />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="syntax">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <SyntaxReference />
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-2 text-accent">About DNA-Lang</h3>
              <p className="text-sm text-muted-foreground">
                A framework for building self-evolving autonomous organisms with SENSE-ACT-EVOLVE architecture
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[var(--neural-violet)]">NQRE Platform</h3>
              <p className="text-sm text-muted-foreground">
                Techno-Biological Autopoietic System for quantum computing research acceleration
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[var(--bio-green)]">Session ID</h3>
              <code className="text-xs text-muted-foreground font-mono">
                GPT4o-AGS-QuantumBootstrap-1026Z
              </code>
            </div>
          </div>
          <Separator className="my-6" />
          <div className="text-center text-sm text-muted-foreground">
            DNA-Lang Specification Framework • Negentropic Self-Assembly Platform
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
