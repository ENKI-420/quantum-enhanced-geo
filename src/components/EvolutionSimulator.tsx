import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Play, Pause, ArrowClockwise, GitBranch } from '@phosphor-icons/react'

interface Generation {
  number: number
  fitness: number
  mutations: number
  population: number
}

export function EvolutionSimulator() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentGeneration, setCurrentGeneration] = useState(0)
  const [mutationRate, setMutationRate] = useState([3])
  const [populationSize, setPopulationSize] = useState([50])
  const [generations, setGenerations] = useState<Generation[]>([
    { number: 0, fitness: 45, mutations: 0, population: 50 }
  ])

  const runGeneration = () => {
    setCurrentGeneration((prev) => prev + 1)
    const prevGen = generations[generations.length - 1]
    const newFitness = Math.min(100, prevGen.fitness + Math.random() * 10 - 2)
    const newMutations = Math.floor(Math.random() * mutationRate[0])
    
    setGenerations((prev) => [
      ...prev,
      {
        number: currentGeneration + 1,
        fitness: newFitness,
        mutations: newMutations,
        population: populationSize[0]
      }
    ])
  }

  const toggleSimulation = () => {
    setIsRunning(!isRunning)
  }

  const resetSimulation = () => {
    setIsRunning(false)
    setCurrentGeneration(0)
    setGenerations([{ number: 0, fitness: 45, mutations: 0, population: populationSize[0] }])
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Mutation Rate: {mutationRate[0]}%</Label>
              <Slider
                value={mutationRate}
                onValueChange={setMutationRate}
                min={1}
                max={10}
                step={1}
                disabled={isRunning}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Population Size: {populationSize[0]}</Label>
              <Slider
                value={populationSize}
                onValueChange={setPopulationSize}
                min={10}
                max={200}
                step={10}
                disabled={isRunning}
                className="mt-2"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={toggleSimulation} className="flex-1 gap-2">
                {isRunning ? <Pause size={18} /> : <Play size={18} />}
                {isRunning ? 'Pause' : 'Start'}
              </Button>
              <Button onClick={resetSimulation} variant="outline" className="gap-2">
                <ArrowClockwise size={18} />
                Reset
              </Button>
            </div>
            {isRunning && (
              <Button onClick={runGeneration} variant="secondary" className="w-full gap-2">
                <GitBranch size={18} />
                Next Generation
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/30">
              <div className="text-sm text-muted-foreground mb-1">Generation</div>
              <div className="text-2xl font-bold text-primary">{currentGeneration}</div>
            </div>
            <div className="p-3 rounded-lg bg-[var(--bio-green)]/10 border border-[var(--bio-green)]/30">
              <div className="text-sm text-muted-foreground mb-1">Fitness Score</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--bio-green)' }}>
                {generations[generations.length - 1].fitness.toFixed(1)}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-accent/10 border border-accent/30">
              <div className="text-sm text-muted-foreground mb-1">Total Mutations</div>
              <div className="text-2xl font-bold text-accent">
                {generations.reduce((sum, g) => sum + g.mutations, 0)}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Evolution Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Avg Fitness:</span>
              <span className="font-semibold">
                {(generations.reduce((sum, g) => sum + g.fitness, 0) / generations.length).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Best Fitness:</span>
              <span className="font-semibold text-[var(--bio-green)]">
                {Math.max(...generations.map(g => g.fitness)).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Mutation Rate:</span>
              <span className="font-semibold">{mutationRate[0]}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Population:</span>
              <span className="font-semibold">{populationSize[0]} organisms</span>
            </div>
            <Badge
              variant="outline"
              className="w-full justify-center mt-2"
              style={{
                backgroundColor: isRunning ? 'var(--bio-green)/10' : 'var(--muted)',
                borderColor: isRunning ? 'var(--bio-green)/30' : 'var(--border)'
              }}
            >
              {isRunning ? 'Evolving...' : 'Paused'}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Fitness Evolution Over Time</CardTitle>
          <CardDescription>
            Track how organism fitness improves across generations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 border rounded-lg bg-gradient-to-br from-card to-muted/20">
            <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fitnessGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--bio-green)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--bio-green)" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              
              {generations.length > 1 && (
                <>
                  <polyline
                    fill="url(#fitnessGradient)"
                    stroke="none"
                    points={
                      generations
                        .map((g, i) => {
                          const x = (i / Math.max(generations.length - 1, 1)) * 800
                          const y = 200 - (g.fitness / 100) * 200
                          return `${x},${y}`
                        })
                        .join(' ') + ` 800,200 0,200`
                    }
                  />
                  <polyline
                    fill="none"
                    stroke="var(--bio-green)"
                    strokeWidth="3"
                    points={generations
                      .map((g, i) => {
                        const x = (i / Math.max(generations.length - 1, 1)) * 800
                        const y = 200 - (g.fitness / 100) * 200
                        return `${x},${y}`
                      })
                      .join(' ')}
                  />
                  {generations.map((g, i) => {
                    const x = (i / Math.max(generations.length - 1, 1)) * 800
                    const y = 200 - (g.fitness / 100) * 200
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="var(--bio-green)"
                      />
                    )
                  })}
                </>
              )}
            </svg>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Generation History</CardTitle>
          <CardDescription>
            Detailed view of each generation's performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {[...generations].reverse().map((gen) => (
              <div
                key={gen.number}
                className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-accent/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Badge variant="outline">Gen {gen.number}</Badge>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Fitness:</span>{' '}
                    <span className="font-semibold">{gen.fitness.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Mutations:</span>{' '}
                    <span className="font-semibold">{gen.mutations}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Pop:</span>{' '}
                    <span className="font-semibold">{gen.population}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
