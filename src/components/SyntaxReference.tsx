import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Code } from '@phosphor-icons/react'

export function SyntaxReference() {
  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Code size={28} className="text-primary" weight="duotone" />
            DNA-Lang Syntax Reference
          </CardTitle>
          <CardDescription className="text-base">
            Complete language specification for defining autonomous organisms
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="structure" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="structure">Structure</TabsTrigger>
          <TabsTrigger value="genes">Genes</TabsTrigger>
          <TabsTrigger value="behaviors">Behaviors</TabsTrigger>
          <TabsTrigger value="consciousness">Consciousness</TabsTrigger>
          <TabsTrigger value="evolution">Evolution</TabsTrigger>
        </TabsList>

        <TabsContent value="structure" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Organism Declaration</CardTitle>
              <CardDescription>Top-level organism definition structure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2">Syntax</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`organism OrganismName {
  genome { ... }
  behaviors { ... }
  consciousness { ... }
  evolution { ... }
}`}</code>
                </pre>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Example</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`organism SimpleBot {
  genome {
    gene Sensor { ... }
  }
  behaviors {
    on detected { ... }
  }
  consciousness {
    self_awareness: 0.5
  }
  evolution {
    mutation_rate: 0.01
  }
}`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Comments</CardTitle>
              <CardDescription>Adding documentation to your organism code</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                <code className="text-sm font-mono">{`// Single-line comment

/*
 * Multi-line comment
 * for detailed explanations
 */

organism Documented {
  // This is the genome section
  genome { ... }
}`}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="genes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gene Definition</CardTitle>
              <CardDescription>Defining genetic components with sense and act capabilities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2">Sensor Gene</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`gene SensorName {
  sense(input_type) -> output_type
  parameter_name: value
  coherence: 0.0..1.0
}`}</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  Sensor genes perceive environmental inputs and transform them into internal signals.
                </p>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Action Gene</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`gene ActorName {
  act(input_type) -> output_type
  power: number
  efficiency: 0.0..1.0
}`}</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  Action genes execute behaviors that affect the organism or its environment.
                </p>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Example</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`gene LightSensor {
  sense(wavelength: 400..700nm) -> photon_energy
  sensitivity: 0.95
  coherence: 0.92
}

gene Motor {
  act(direction, speed) -> movement
  max_speed: 100
  efficiency: 0.85
}`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Types</CardTitle>
              <CardDescription>Available types for gene parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono font-semibold">number</code>
                  <p className="text-xs text-muted-foreground mt-1">Floating-point numeric value</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono font-semibold">range</code>
                  <p className="text-xs text-muted-foreground mt-1">Min..max numeric range</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono font-semibold">quantum_state</code>
                  <p className="text-xs text-muted-foreground mt-1">Quantum computational state</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono font-semibold">energy</code>
                  <p className="text-xs text-muted-foreground mt-1">Energy quantity in arbitrary units</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behaviors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Behavior Rules</CardTitle>
              <CardDescription>Stimulus-response pattern definitions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2">Syntax</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`on trigger_condition {
  action_statement
  priority: low | medium | high | critical
}`}</code>
                </pre>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Examples</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`on light_detected(intensity > 0.5) {
  activate PhotoReceptor
  priority: high
}

on energy_low(level < 0.2) {
  seek_energy_source
  reduce_activity(0.5)
  priority: critical
}

on obstacle_detected {
  change_direction(random_angle)
  priority: medium
}`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Conditional Triggers</CardTitle>
              <CardDescription>Available trigger conditions and operators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono">condition &gt; value</code>
                  <p className="text-xs text-muted-foreground mt-1">Greater than comparison</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono">condition &lt; value</code>
                  <p className="text-xs text-muted-foreground mt-1">Less than comparison</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono">event_name</code>
                  <p className="text-xs text-muted-foreground mt-1">Simple event trigger</p>
                </div>
                <div className="p-3 rounded-lg border bg-card">
                  <code className="text-sm font-mono">event(param: value)</code>
                  <p className="text-xs text-muted-foreground mt-1">Parameterized event</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Priority Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border bg-destructive/5 border-destructive/30">
                  <Badge variant="destructive" className="mb-1">critical</Badge>
                  <p className="text-xs text-muted-foreground">Survival-critical behaviors</p>
                </div>
                <div className="p-3 rounded-lg border bg-accent/5 border-accent/30">
                  <Badge variant="outline" className="mb-1 bg-accent/10">high</Badge>
                  <p className="text-xs text-muted-foreground">Important responses</p>
                </div>
                <div className="p-3 rounded-lg border bg-secondary/5 border-secondary/30">
                  <Badge variant="secondary" className="mb-1">medium</Badge>
                  <p className="text-xs text-muted-foreground">Normal priority</p>
                </div>
                <div className="p-3 rounded-lg border bg-muted/50">
                  <Badge variant="outline" className="mb-1">low</Badge>
                  <p className="text-xs text-muted-foreground">Background tasks</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consciousness" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Consciousness Configuration</CardTitle>
              <CardDescription>Defining self-awareness and cognitive capabilities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2">Syntax</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`consciousness {
  self_awareness: 0.0..1.0
  memory_depth: number
  learning_rate: 0.0..1.0
}`}</code>
                </pre>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Parameters</Badge>
                <div className="space-y-3 mt-3">
                  <div className="p-3 rounded-lg border bg-card">
                    <div className="font-semibold text-sm mb-1">self_awareness</div>
                    <p className="text-sm text-muted-foreground">
                      Level of meta-cognitive awareness (0 = reactive, 1 = fully self-aware)
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-card">
                    <div className="font-semibold text-sm mb-1">memory_depth</div>
                    <p className="text-sm text-muted-foreground">
                      Number of past patterns and experiences stored in memory
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-card">
                    <div className="font-semibold text-sm mb-1">learning_rate</div>
                    <p className="text-sm text-muted-foreground">
                      Rate at which organism adapts to new patterns (0 = fixed, 1 = rapid learning)
                    </p>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Example</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`consciousness {
  self_awareness: 0.85
  memory_depth: 10000
  learning_rate: 0.08
}`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evolution" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Evolution Parameters</CardTitle>
              <CardDescription>Configuring self-evolution and adaptation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge variant="outline" className="mb-2">Syntax</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`evolution {
  mutation_rate: 0.0..1.0
  fitness_function: expression
}`}</code>
                </pre>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Parameters</Badge>
                <div className="space-y-3 mt-3">
                  <div className="p-3 rounded-lg border bg-card">
                    <div className="font-semibold text-sm mb-1">mutation_rate</div>
                    <p className="text-sm text-muted-foreground">
                      Probability of genetic changes per generation (0 = stable, 1 = chaotic)
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-card">
                    <div className="font-semibold text-sm mb-1">fitness_function</div>
                    <p className="text-sm text-muted-foreground">
                      Mathematical expression evaluating organism success (higher = better)
                    </p>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <Badge variant="outline" className="mb-2">Fitness Function Examples</Badge>
                <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                  <code className="text-sm font-mono">{`// Energy efficiency
fitness_function: energy_collected / energy_spent

// Survival-weighted performance
fitness_function: (survival_time * 0.6) + (offspring * 0.4)

// Multi-objective optimization
fitness_function: speed * accuracy * (1 - error_rate)

// Quantum advantage
fitness_function: coherence_time * entanglement_degree`}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Complete Example</CardTitle>
              <CardDescription>Full organism with all components</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="p-4 rounded-lg bg-muted overflow-x-auto">
                <code className="text-sm font-mono leading-relaxed">{`organism AdaptiveExplorer {
  genome {
    gene ProximitySensor {
      sense(distance) -> obstacle_map
      range: 50
      coherence: 0.88
    }
    
    gene Navigator {
      act(obstacle_map) -> movement_vector
      speed: 10
      efficiency: 0.90
    }
  }
  
  behaviors {
    on obstacle_near(distance < 5) {
      activate Navigator
      change_direction(90)
      priority: high
    }
    
    on clear_path {
      move_forward
      priority: medium
    }
  }
  
  consciousness {
    self_awareness: 0.7
    memory_depth: 1000
    learning_rate: 0.05
  }
  
  evolution {
    mutation_rate: 0.02
    fitness_function: distance_traveled / collisions
  }
}`}</code>
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
