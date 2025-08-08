import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

interface QuantumCircuitProps {
  qubits: number
  gates: Array<{ type: string; qubit: number; rotation?: number }>
  showMeasurement?: boolean
}

export function QuantumCircuit({ qubits, gates, showMeasurement = true }: QuantumCircuitProps) {
  const qubitHeight = 60
  const gateWidth = 50
  const circuitWidth = Math.max(gates.length * gateWidth + 100, 400)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Quantum Graph Neural Network Circuit
          <Badge variant="secondary">{qubits} Qubits</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <svg
          width={circuitWidth}
          height={qubits * qubitHeight + 40}
          className="border rounded-md bg-card"
        >
          {/* Qubit lines */}
          {Array.from({ length: qubits }, (_, i) => (
            <g key={`qubit-${i}`}>
              <line
                x1={20}
                y1={30 + i * qubitHeight}
                x2={circuitWidth - 20}
                y2={30 + i * qubitHeight}
                stroke="currentColor"
                strokeWidth={2}
                className="text-muted-foreground"
              />
              <text
                x={10}
                y={35 + i * qubitHeight}
                className="text-xs fill-current text-foreground"
                textAnchor="middle"
              >
                q{i}
              </text>
            </g>
          ))}

          {/* Quantum gates */}
          {gates.map((gate, index) => {
            const x = 50 + index * gateWidth
            const y = 10 + gate.qubit * qubitHeight

            if (gate.type === 'H') {
              // Hadamard gate
              return (
                <g key={`gate-${index}`}>
                  <rect
                    x={x - 15}
                    y={y}
                    width={30}
                    height={30}
                    fill="oklch(0.35 0.15 240)"
                    stroke="currentColor"
                    rx={4}
                  />
                  <text
                    x={x}
                    y={y + 20}
                    className="text-sm fill-white"
                    textAnchor="middle"
                  >
                    H
                  </text>
                </g>
              )
            } else if (gate.type === 'RY') {
              // Rotation Y gate
              return (
                <g key={`gate-${index}`}>
                  <rect
                    x={x - 15}
                    y={y}
                    width={30}
                    height={30}
                    fill="oklch(0.55 0.15 120)"
                    stroke="currentColor"
                    rx={4}
                  />
                  <text
                    x={x}
                    y={y + 20}
                    className="text-xs fill-white"
                    textAnchor="middle"
                  >
                    RY
                  </text>
                </g>
              )
            } else if (gate.type === 'CNOT' && index < gates.length - 1) {
              // CNOT gate (control and target)
              const targetQubit = gates[index + 1]?.qubit ?? gate.qubit
              const controlY = y + 20
              const targetY = 30 + targetQubit * qubitHeight
              
              return (
                <g key={`gate-${index}`}>
                  {/* Control qubit */}
                  <circle
                    cx={x}
                    cy={controlY}
                    r={5}
                    fill="oklch(0.75 0.12 180)"
                    stroke="currentColor"
                  />
                  {/* Connection line */}
                  <line
                    x1={x}
                    y1={controlY}
                    x2={x}
                    y2={targetY}
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                  {/* Target qubit */}
                  <circle
                    cx={x}
                    cy={targetY}
                    r={15}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                  <line
                    x1={x - 10}
                    y1={targetY}
                    x2={x + 10}
                    y2={targetY}
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                  <line
                    x1={x}
                    y1={targetY - 10}
                    x2={x}
                    y2={targetY + 10}
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                </g>
              )
            }
            return null
          })}

          {/* Measurement */}
          {showMeasurement && (
            <g>
              {Array.from({ length: qubits }, (_, i) => (
                <g key={`measure-${i}`}>
                  <rect
                    x={circuitWidth - 60}
                    y={10 + i * qubitHeight}
                    width={35}
                    height={30}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    rx={4}
                  />
                  <path
                    d={`M ${circuitWidth - 55} ${25 + i * qubitHeight} Q ${circuitWidth - 42.5} ${15 + i * qubitHeight} ${circuitWidth - 30} ${25 + i * qubitHeight}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                  <line
                    x1={circuitWidth - 42.5}
                    y1={25 + i * qubitHeight}
                    x2={circuitWidth - 35}
                    y2={32 + i * qubitHeight}
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                </g>
              ))}
            </g>
          )}
        </svg>
      </CardContent>
    </Card>
  )
}

interface QuantumStateProps {
  amplitudes: Array<{ state: string; amplitude: number; phase: number }>
}

export function QuantumStateVisualizer({ amplitudes }: QuantumStateProps) {
  const maxAmplitude = Math.max(...amplitudes.map(a => Math.abs(a.amplitude)))

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Quantum State Amplitudes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {amplitudes.map((amp, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="scientific-mono text-sm">|{amp.state}⟩</span>
              <span className="text-sm text-muted-foreground">
                {amp.amplitude.toFixed(3)}e^{amp.phase.toFixed(2)}i
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Progress 
                value={(Math.abs(amp.amplitude) / maxAmplitude) * 100} 
                className="flex-1"
              />
              <span className="text-xs text-muted-foreground w-12">
                {((Math.abs(amp.amplitude) ** 2) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}