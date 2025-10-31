import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { FlowArrow, CircleDashed, ArrowRight } from '@phosphor-icons/react'

export function NQREArchitecture() {
  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <FlowArrow size={28} className="text-primary" weight="duotone" />
            NQRE Architecture Overview
          </CardTitle>
          <CardDescription className="text-base">
            Negentropic Quantum Research Engine • Techno-Biological Autopoietic System
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              The NQRE platform implements a SENSE-ACT-EVOLVE architecture where organisms 
              continuously perceive their environment, execute actions based on genetic programming, 
              and evolve through quantum-enhanced selection mechanisms.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-primary/30">
          <CardHeader>
            <Badge variant="outline" className="w-fit bg-primary/10 border-primary/30 mb-2">
              Phase 1
            </Badge>
            <CardTitle className="text-xl">SENSE</CardTitle>
            <CardDescription>Environmental perception and data acquisition</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-primary" />
                Sensory Genes
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Specialized genetic modules that detect environmental signals, patterns, and stimuli
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-primary" />
                Quantum Sensing
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Leverage superposition to sense multiple environmental states simultaneously
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-primary" />
                Pattern Recognition
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Neural networks identify complex patterns in sensory data streams
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/30">
          <CardHeader>
            <Badge variant="outline" className="w-fit bg-secondary/10 border-secondary/30 mb-2">
              Phase 2
            </Badge>
            <CardTitle className="text-xl">ACT</CardTitle>
            <CardDescription>Response execution and behavioral manifestation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-[var(--neural-violet)]" />
                Action Genes
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Genetic modules that execute specific behaviors in response to sensory triggers
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-[var(--neural-violet)]" />
                Priority System
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Behaviors are ranked and executed based on urgency and resource availability
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-[var(--neural-violet)]" />
                Consciousness Integration
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Self-awareness modulates actions through meta-cognitive evaluation
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/30">
          <CardHeader>
            <Badge variant="outline" className="w-fit bg-accent/10 border-accent/30 mb-2">
              Phase 3
            </Badge>
            <CardTitle className="text-xl">EVOLVE</CardTitle>
            <CardDescription>Adaptation, learning, and self-improvement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-accent" />
                Genetic Mutation
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Controlled variation in genetic code creates new behavioral possibilities
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-accent" />
                Fitness Evaluation
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                Custom fitness functions measure organism performance and success
              </p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="font-semibold text-sm flex items-center gap-2">
                <CircleDashed size={16} className="text-accent" />
                Selection & Breeding
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                High-fitness organisms propagate their genetic material to future generations
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Flow Architecture</CardTitle>
          <CardDescription>
            How information flows through the NQRE system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-lg border bg-primary/5">
              <Badge className="bg-primary text-primary-foreground">1</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Environmental Input</div>
                <div className="text-sm text-muted-foreground">
                  Raw sensory data enters through organism's sensor genes
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border bg-primary/5">
              <Badge className="bg-primary text-primary-foreground">2</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Quantum Processing</div>
                <div className="text-sm text-muted-foreground">
                  Data processed through quantum circuits with superposition and entanglement
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border bg-secondary/5">
              <Badge className="bg-secondary text-secondary-foreground">3</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Behavior Matching</div>
                <div className="text-sm text-muted-foreground">
                  Processed data matched against organism's behavioral library
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border bg-secondary/5">
              <Badge className="bg-secondary text-secondary-foreground">4</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Priority Resolution</div>
                <div className="text-sm text-muted-foreground">
                  Competing behaviors ranked and selected based on priority weights
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border bg-accent/5">
              <Badge className="bg-accent text-accent-foreground">5</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Action Execution</div>
                <div className="text-sm text-muted-foreground">
                  Selected behavior executed via action genes, affecting environment
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg border bg-accent/5">
              <Badge className="bg-accent text-accent-foreground">6</Badge>
              <ArrowRight size={20} className="text-muted-foreground" />
              <div className="flex-1">
                <div className="font-semibold">Learning & Evolution</div>
                <div className="text-sm text-muted-foreground">
                  Outcome evaluated, memory updated, genetic code potentially mutated
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Key Principles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border bg-card">
              <div className="font-semibold mb-1">Autopoiesis</div>
              <p className="text-sm text-muted-foreground">
                Self-creating and self-maintaining through continuous energy and information processing
              </p>
            </div>
            <div className="p-3 rounded-lg border bg-card">
              <div className="font-semibold mb-1">Negentropy</div>
              <p className="text-sm text-muted-foreground">
                Active reduction of entropy through organized energy management and structural maintenance
              </p>
            </div>
            <div className="p-3 rounded-lg border bg-card">
              <div className="font-semibold mb-1">Emergence</div>
              <p className="text-sm text-muted-foreground">
                Complex behaviors and consciousness arise from simple genetic rules and quantum interactions
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Capabilities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="mt-0.5">✓</Badge>
              <div className="text-sm">
                Real-time quantum state manipulation and measurement
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="mt-0.5">✓</Badge>
              <div className="text-sm">
                Parallel exploration of solution spaces via superposition
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="mt-0.5">✓</Badge>
              <div className="text-sm">
                Self-modifying genetic code based on environmental feedback
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="mt-0.5">✓</Badge>
              <div className="text-sm">
                Emergent consciousness through hierarchical processing layers
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="mt-0.5">✓</Badge>
              <div className="text-sm">
                Collective intelligence via quantum entanglement networks
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
