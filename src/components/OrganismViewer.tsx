import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Organism } from '@/data/organisms'
import { Code, Dna, Lightning, Brain } from '@phosphor-icons/react'

interface OrganismViewerProps {
  organism: Organism
}

export function OrganismViewer({ organism }: OrganismViewerProps) {
  return (
    <div className="space-y-6">
      <Card className="border-2 border-accent/30 bg-gradient-to-br from-card via-card to-accent/5">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-3xl mb-2">{organism.name}</CardTitle>
              <CardDescription className="text-base">{organism.description}</CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {organism.category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="text-sm text-muted-foreground mb-1">Quantum Coherence</div>
              <div className="text-2xl font-semibold text-primary">
                {(organism.quantumProperties.coherence * 100).toFixed(0)}%
              </div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
              <div className="text-sm text-muted-foreground mb-1">Self-Awareness</div>
              <div className="text-2xl font-semibold text-[var(--neural-violet)]">
                {(organism.consciousness.selfAwareness * 100).toFixed(0)}%
              </div>
            </div>
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
              <div className="text-sm text-muted-foreground mb-1">Evolution Rate</div>
              <div className="text-2xl font-semibold text-accent">
                {(organism.evolutionRate * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="dna" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dna" className="gap-2">
            <Code size={16} />
            DNA-Lang
          </TabsTrigger>
          <TabsTrigger value="genes" className="gap-2">
            <Dna size={16} />
            Genes
          </TabsTrigger>
          <TabsTrigger value="behaviors" className="gap-2">
            <Lightning size={16} />
            Behaviors
          </TabsTrigger>
          <TabsTrigger value="consciousness" className="gap-2">
            <Brain size={16} />
            Consciousness
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dna" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>DNA-Lang Specification</CardTitle>
              <CardDescription>Complete organism definition in DNA-Lang syntax</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                <code className="text-sm font-mono leading-relaxed">{organism.dnaLang}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="genes" className="mt-4">
          <div className="space-y-4">
            {organism.genes.map((gene) => (
              <Card key={gene.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{gene.name}</CardTitle>
                      <CardDescription className="mt-1">{gene.function}</CardDescription>
                    </div>
                    {gene.quantumCoherence && (
                      <Badge variant="outline" className="bg-primary/10 border-primary/30">
                        Coherence: {(gene.quantumCoherence * 100).toFixed(0)}%
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Sequence:</span>
                    <code className="px-2 py-1 rounded bg-muted text-sm font-mono font-medium">
                      {gene.sequence}
                    </code>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="behaviors" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Behavioral Patterns</CardTitle>
              <CardDescription>Stimulus-response patterns ordered by priority</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {organism.behaviors.map((behavior, index) => (
                  <div key={index} className="p-3 rounded-lg border bg-card">
                    <div className="flex items-start justify-between mb-2">
                      <code className="text-sm font-mono text-primary font-medium">
                        {behavior.trigger}
                      </code>
                      <Badge variant="secondary" className="text-xs">
                        Priority {behavior.priority}
                      </Badge>
                    </div>
                    <Separator className="my-2" />
                    <div className="text-sm text-muted-foreground">
                      → {behavior.action}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consciousness" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Consciousness Metrics</CardTitle>
                <CardDescription>Self-awareness and cognitive capabilities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Self-Awareness</span>
                    <span className="text-sm font-semibold">
                      {(organism.consciousness.selfAwareness * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-secondary to-accent transition-all"
                      style={{ width: `${organism.consciousness.selfAwareness * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Memory Depth</span>
                    <span className="text-sm font-semibold">
                      {organism.consciousness.memory.toLocaleString()} patterns
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                      style={{ width: `${Math.min((organism.consciousness.memory / 10000) * 100, 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Learning Rate</span>
                    <span className="text-sm font-semibold">
                      {(organism.consciousness.learning * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-primary transition-all"
                      style={{ width: `${organism.consciousness.learning * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quantum Properties</CardTitle>
                <CardDescription>Quantum computational characteristics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Coherence</span>
                    <span className="text-sm font-semibold">
                      {(organism.quantumProperties.coherence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${organism.quantumProperties.coherence * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Entanglement</span>
                    <span className="text-sm font-semibold">
                      {(organism.quantumProperties.entanglement * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-secondary transition-all"
                      style={{ width: `${organism.quantumProperties.entanglement * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Superposition</span>
                    <span className="text-sm font-semibold">
                      {(organism.quantumProperties.superposition * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${organism.quantumProperties.superposition * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
