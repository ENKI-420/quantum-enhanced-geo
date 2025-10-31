import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Waveform, Atom, Lightning } from '@phosphor-icons/react'

export function QuantumVisualizer() {
  const [coherence, setCoherence] = useState(0.92)
  const [entanglement, setEntanglement] = useState(0.85)
  const [superposition, setSuperposition] = useState(0.78)

  useEffect(() => {
    const interval = setInterval(() => {
      setCoherence((prev) => Math.max(0.7, Math.min(0.99, prev + (Math.random() - 0.5) * 0.05)))
      setEntanglement((prev) => Math.max(0.6, Math.min(0.99, prev + (Math.random() - 0.5) * 0.05)))
      setSuperposition((prev) => Math.max(0.5, Math.min(0.95, prev + (Math.random() - 0.5) * 0.05)))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waveform size={24} className="text-primary" weight="duotone" />
            Quantum State Visualization
          </CardTitle>
          <CardDescription>
            Real-time quantum properties of the NQRE system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
              <div className="flex items-center gap-2 mb-2">
                <Atom size={20} className="text-primary" />
                <span className="text-sm font-medium">Coherence</span>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">
                {(coherence * 100).toFixed(1)}%
              </div>
              <div className="h-2 rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-1000"
                  style={{ width: `${coherence * 100}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/30">
              <div className="flex items-center gap-2 mb-2">
                <Lightning size={20} className="text-[var(--neural-violet)]" />
                <span className="text-sm font-medium">Entanglement</span>
              </div>
              <div className="text-3xl font-bold text-[var(--neural-violet)] mb-2">
                {(entanglement * 100).toFixed(1)}%
              </div>
              <div className="h-2 rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-secondary transition-all duration-1000"
                  style={{ width: `${entanglement * 100}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
              <div className="flex items-center gap-2 mb-2">
                <Waveform size={20} className="text-accent" />
                <span className="text-sm font-medium">Superposition</span>
              </div>
              <div className="text-3xl font-bold text-accent mb-2">
                {(superposition * 100).toFixed(1)}%
              </div>
              <div className="h-2 rounded-full bg-background overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-1000"
                  style={{ width: `${superposition * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="relative h-64 rounded-lg bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border border-border overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full border-4 border-primary/30 animate-pulse-glow"
                  style={{
                    transform: `scale(${coherence})`,
                    transition: 'transform 2s ease-in-out'
                  }}
                />
                <div
                  className="absolute inset-0 w-32 h-32 rounded-full border-4 border-secondary/30"
                  style={{
                    transform: `scale(${entanglement}) rotate(${entanglement * 360}deg)`,
                    transition: 'transform 2s ease-in-out'
                  }}
                />
                <div
                  className="absolute inset-0 w-32 h-32 rounded-full border-4 border-accent/30"
                  style={{
                    transform: `scale(${superposition}) rotate(${-superposition * 360}deg)`,
                    transition: 'transform 2s ease-in-out'
                  }}
                />
              </div>
            </div>
            <div className="absolute top-4 right-4">
              <Badge variant="outline" className="bg-card/80 backdrop-blur-sm">
                Live Visualization
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quantum Coherence</CardTitle>
            <CardDescription>Measure of quantum state preservation</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Quantum coherence represents how well the system maintains quantum properties without
              decoherence. Higher values indicate better quantum state preservation and computational
              reliability.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Current State:</span>
                <span className="font-semibold text-primary">
                  {coherence > 0.9 ? 'Excellent' : coherence > 0.8 ? 'Good' : 'Fair'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Decoherence Time:</span>
                <span className="font-mono">{(coherence * 100).toFixed(0)} μs</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quantum Entanglement</CardTitle>
            <CardDescription>Degree of quantum correlation</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Entanglement measures the quantum correlations between different parts of the system.
              Higher entanglement enables more powerful parallel processing and information sharing.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Entangled Qubits:</span>
                <span className="font-mono">{Math.floor(entanglement * 128)}</span>
              </div>
              <div className="flex justify-between">
                <span>Correlation Strength:</span>
                <span className="font-semibold text-[var(--neural-violet)]">
                  {(entanglement * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quantum Superposition</CardTitle>
            <CardDescription>Multiple state capability</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Superposition allows the system to exist in multiple states simultaneously, enabling
              parallel exploration of solution spaces and quantum speedup.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Active States:</span>
                <span className="font-mono">{Math.pow(2, Math.floor(superposition * 10))}</span>
              </div>
              <div className="flex justify-between">
                <span>Computation Speedup:</span>
                <span className="font-semibold text-accent">
                  {(superposition * 1000).toFixed(0)}x
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Health</CardTitle>
            <CardDescription>Overall quantum system status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Overall Performance</span>
                  <span className="text-sm font-semibold">
                    {((coherence + entanglement + superposition) / 3 * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                    style={{ width: `${(coherence + entanglement + superposition) / 3 * 100}%` }}
                  />
                </div>
              </div>
              <Badge
                variant="outline"
                className="w-full justify-center bg-primary/5 border-primary/30 text-primary"
              >
                System Operational
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
