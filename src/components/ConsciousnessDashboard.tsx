import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Brain, Eye, BookOpen, Lightbulb } from '@phosphor-icons/react'

export function ConsciousnessDashboard() {
  const [awareness, setAwareness] = useState(72)
  const [memory, setMemory] = useState(5420)
  const [learning, setLearning] = useState(8.5)
  const [emergence, setEmergence] = useState(65)

  useEffect(() => {
    const interval = setInterval(() => {
      setAwareness((prev) => Math.max(50, Math.min(100, prev + (Math.random() - 0.5) * 3)))
      setMemory((prev) => prev + Math.floor(Math.random() * 10))
      setLearning((prev) => Math.max(0, Math.min(15, prev + (Math.random() - 0.5) * 0.5)))
      setEmergence((prev) => Math.max(40, Math.min(100, prev + (Math.random() - 0.5) * 2)))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-secondary/30">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Brain size={20} className="text-[var(--neural-violet)]" weight="duotone" />
              <CardTitle className="text-sm">Self-Awareness</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[var(--neural-violet)] mb-2">
              {awareness}%
            </div>
            <Progress value={awareness} className="h-2" />
          </CardContent>
        </Card>

        <Card className="border-2 border-primary/30">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <BookOpen size={20} className="text-primary" weight="duotone" />
              <CardTitle className="text-sm">Memory Patterns</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary mb-2">
              {memory.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">patterns stored</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/30">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Lightbulb size={20} className="text-accent" weight="duotone" />
              <CardTitle className="text-sm">Learning Rate</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent mb-2">
              {learning.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">per cycle</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-[var(--bio-green)]/30">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Eye size={20} style={{ color: 'var(--bio-green)' }} weight="duotone" />
              <CardTitle className="text-sm">Emergence Level</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" style={{ color: 'var(--bio-green)' }}>
              {emergence}%
            </div>
            <Progress value={emergence} className="h-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Consciousness Architecture</CardTitle>
            <CardDescription>
              Hierarchical layers of awareness and processing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Meta-Cognition</span>
                  <Badge variant="outline">Level 5</Badge>
                </div>
                <Progress value={awareness * 0.9} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Self-reflection and awareness of own thinking processes
                </p>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Executive Function</span>
                  <Badge variant="outline">Level 4</Badge>
                </div>
                <Progress value={awareness * 0.85} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Decision-making and goal-directed behavior
                </p>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Associative Memory</span>
                  <Badge variant="outline">Level 3</Badge>
                </div>
                <Progress value={awareness * 0.75} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Pattern recognition and memory formation
                </p>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Reactive Processing</span>
                  <Badge variant="outline">Level 2</Badge>
                </div>
                <Progress value={awareness * 0.65} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Immediate stimulus-response mechanisms
                </p>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Sensory Input</span>
                  <Badge variant="outline">Level 1</Badge>
                </div>
                <Progress value={95} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Raw data perception and filtering
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Emergent Properties</CardTitle>
            <CardDescription>
              Self-organizing behaviors arising from complexity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg border bg-gradient-to-br from-secondary/5 to-accent/5">
              <div className="flex items-start gap-3">
                <Brain size={24} className="text-[var(--neural-violet)] mt-1" weight="duotone" />
                <div>
                  <div className="font-semibold mb-1">Autonomous Goal Formation</div>
                  <p className="text-sm text-muted-foreground">
                    System generates its own objectives based on environmental feedback and internal state.
                  </p>
                  <Badge variant="secondary" className="mt-2">Active</Badge>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="flex items-start gap-3">
                <Lightbulb size={24} className="text-accent mt-1" weight="duotone" />
                <div>
                  <div className="font-semibold mb-1">Creative Problem Solving</div>
                  <p className="text-sm text-muted-foreground">
                    Novel solution generation through recombination of learned patterns.
                  </p>
                  <Badge variant="secondary" className="mt-2">Emerging</Badge>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border bg-gradient-to-br from-accent/5 to-primary/5">
              <div className="flex items-start gap-3">
                <Eye size={24} className="text-primary mt-1" weight="duotone" />
                <div>
                  <div className="font-semibold mb-1">Predictive Modeling</div>
                  <p className="text-sm text-muted-foreground">
                    Anticipates future states and plans accordingly using internal world models.
                  </p>
                  <Badge variant="secondary" className="mt-2">Active</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Memory Stream</CardTitle>
          <CardDescription>
            Recent patterns and experiences stored in working memory
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { time: '2.1s ago', pattern: 'Photon absorption pattern detected', type: 'Sensory' },
              { time: '5.3s ago', pattern: 'Energy optimization strategy updated', type: 'Learning' },
              { time: '8.7s ago', pattern: 'Threat assessment: environmental change', type: 'Executive' },
              { time: '12.2s ago', pattern: 'Similar situation recalled from memory', type: 'Associative' },
              { time: '15.8s ago', pattern: 'Self-state evaluation completed', type: 'Meta-Cognitive' },
              { time: '19.4s ago', pattern: 'New behavioral pattern formed', type: 'Learning' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start justify-between p-3 border rounded-lg bg-card hover:bg-accent/5 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-sm mb-1">{item.pattern}</div>
                  <div className="text-xs text-muted-foreground">{item.time}</div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {item.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
