import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { 
  Cpu, 
  Activity, 
  Thermometer, 
  Zap, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Gauge
} from '@phosphor-icons/react'

interface QuantumSystem {
  id: string
  name: string
  type: string
  location: string
  status: 'online' | 'maintenance' | 'offline' | 'calibrating'
  qubits: number
  connectivity: number
  temperature: number
  uptime: number
  errorRate: number
  fidelity: number
  coherenceTime: number
  gateTime: number
  readoutFidelity: number
  crosstalk: number
  calibrationDate: string
}

interface SystemMetrics {
  systemId: string
  timestamp: number
  cpuUsage: number
  memoryUsage: number
  networkLatency: number
  queueDepth: number
  jobsCompleted: number
  averageJobTime: number
}

interface QuantumJob {
  id: string
  systemId: string
  status: 'queued' | 'running' | 'completed' | 'failed'
  priority: 'low' | 'normal' | 'high'
  qubitsRequired: number
  estimatedTime: number
  actualTime?: number
  submittedAt: number
  completedAt?: number
}

export function QuantumHardwareMonitor() {
  const [quantumSystems, setQuantumSystems] = useKV<QuantumSystem[]>('quantumSystems', [])
  const [systemMetrics, setSystemMetrics] = useKV<SystemMetrics[]>('systemMetrics', [])
  const [activeJobs, setActiveJobs] = useKV<QuantumJob[]>('activeJobs', [])
  const [selectedSystem, setSelectedSystem] = useState<string>('')
  const [isMonitoring, setIsMonitoring] = useState(false)

  // Initialize quantum systems data
  useEffect(() => {
    if (quantumSystems.length === 0) {
      const initialSystems: QuantumSystem[] = [
        {
          id: 'ibm-quantum-falcon',
          name: 'IBM Quantum Falcon r5.11L',
          type: 'Superconducting',
          location: 'IBM Quantum Network - Yorktown',
          status: 'online',
          qubits: 127,
          connectivity: 85,
          temperature: 0.012,
          uptime: 99.2,
          errorRate: 0.0024,
          fidelity: 0.9921,
          coherenceTime: 112.5,
          gateTime: 35.2,
          readoutFidelity: 0.9845,
          crosstalk: 0.0018,
          calibrationDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'google-sycamore',
          name: 'Google Sycamore',
          type: 'Superconducting',
          location: 'Google Quantum AI - Santa Barbara',
          status: 'online',
          qubits: 70,
          connectivity: 92,
          temperature: 0.008,
          uptime: 97.8,
          errorRate: 0.0019,
          fidelity: 0.9934,
          coherenceTime: 125.8,
          gateTime: 12.5,
          readoutFidelity: 0.9912,
          crosstalk: 0.0012,
          calibrationDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'rigetti-aspen',
          name: 'Rigetti Aspen-M-3',
          type: 'Superconducting',
          location: 'Rigetti Computing - Berkeley',
          status: 'calibrating',
          qubits: 80,
          connectivity: 78,
          temperature: 0.015,
          uptime: 94.5,
          errorRate: 0.0031,
          fidelity: 0.9887,
          coherenceTime: 98.3,
          gateTime: 28.7,
          readoutFidelity: 0.9798,
          crosstalk: 0.0025,
          calibrationDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'ionq-aria',
          name: 'IonQ Aria',
          type: 'Trapped Ion',
          location: 'IonQ - College Park',
          status: 'online',
          qubits: 32,
          connectivity: 100,
          temperature: 0.0001,
          uptime: 98.9,
          errorRate: 0.0008,
          fidelity: 0.9965,
          coherenceTime: 10000,
          gateTime: 75,
          readoutFidelity: 0.9958,
          crosstalk: 0.0003,
          calibrationDate: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
      setQuantumSystems(initialSystems)
      setSelectedSystem(initialSystems[0].id)
    }
  }, [quantumSystems, setQuantumSystems])

  // Real-time monitoring simulation
  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      // Update system metrics
      setSystemMetrics(current => {
        const newMetrics = quantumSystems.map(system => ({
          systemId: system.id,
          timestamp: Date.now(),
          cpuUsage: 30 + Math.random() * 40,
          memoryUsage: 45 + Math.random() * 30,
          networkLatency: 1 + Math.random() * 5,
          queueDepth: Math.floor(Math.random() * 15),
          jobsCompleted: Math.floor(50 + Math.random() * 200),
          averageJobTime: 120 + Math.random() * 180
        }))
        
        return [...newMetrics, ...current.slice(0, 100)]
      })

      // Randomly update system status and metrics
      setQuantumSystems(current => 
        current.map(system => ({
          ...system,
          temperature: system.temperature + (Math.random() - 0.5) * 0.002,
          errorRate: Math.max(0.0001, system.errorRate + (Math.random() - 0.5) * 0.0005),
          fidelity: Math.min(0.999, Math.max(0.98, system.fidelity + (Math.random() - 0.5) * 0.002)),
          coherenceTime: system.coherenceTime + (Math.random() - 0.5) * 5,
          uptime: Math.min(100, Math.max(90, system.uptime + (Math.random() - 0.5) * 0.1))
        }))
      )

      // Simulate job completion
      setActiveJobs(current => 
        current.map(job => {
          if (job.status === 'running' && Math.random() < 0.1) {
            return {
              ...job,
              status: Math.random() < 0.95 ? 'completed' : 'failed',
              completedAt: Date.now(),
              actualTime: job.estimatedTime * (0.8 + Math.random() * 0.4)
            }
          }
          return job
        })
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [isMonitoring, quantumSystems, setSystemMetrics, setQuantumSystems, setActiveJobs])

  const startMonitoring = () => {
    setIsMonitoring(true)
    toast.success('Real-time quantum hardware monitoring started')
  }

  const stopMonitoring = () => {
    setIsMonitoring(false)
    toast.info('Quantum hardware monitoring paused')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'default'
      case 'calibrating': return 'secondary'
      case 'maintenance': return 'outline'
      case 'offline': return 'destructive'
      default: return 'outline'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-4 h-4" />
      case 'calibrating': return <Clock className="w-4 h-4" />
      case 'maintenance': return <AlertTriangle className="w-4 h-4" />
      case 'offline': return <XCircle className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  const selectedSystemData = quantumSystems.find(s => s.id === selectedSystem)
  const selectedSystemMetrics = systemMetrics.find(m => m.systemId === selectedSystem)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Quantum Hardware Monitor</h2>
          <p className="text-muted-foreground">
            Real-time monitoring of quantum computing systems worldwide
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant={isMonitoring ? "default" : "secondary"}>
            <Activity className="w-3 h-3 mr-1" />
            {isMonitoring ? 'Live Monitoring' : 'Monitoring Paused'}
          </Badge>
          <Button 
            onClick={isMonitoring ? stopMonitoring : startMonitoring}
            variant={isMonitoring ? "outline" : "default"}
          >
            {isMonitoring ? 'Pause' : 'Start'} Monitoring
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {quantumSystems.map(system => (
          <Card 
            key={system.id}
            className={`cursor-pointer transition-all ${
              selectedSystem === system.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedSystem(system.id)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant={getStatusColor(system.status)}>
                  {getStatusIcon(system.status)}
                  <span className="ml-1 capitalize">{system.status}</span>
                </Badge>
                <Cpu className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-1">{system.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{system.location}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Qubits:</span>
                  <span className="font-medium">{system.qubits}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fidelity:</span>
                  <span className="font-medium">{(system.fidelity * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime:</span>
                  <span className="font-medium text-primary">{system.uptime.toFixed(1)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedSystemData && (
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">System Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
            <TabsTrigger value="jobs">Job Queue</TabsTrigger>
            <TabsTrigger value="calibration">Calibration Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>System Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Badge variant={getStatusColor(selectedSystemData.status)} className="flex items-center space-x-1">
                      {getStatusIcon(selectedSystemData.status)}
                      <span className="capitalize">{selectedSystemData.status}</span>
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Uptime</span>
                      <span className="text-sm font-medium">{selectedSystemData.uptime.toFixed(1)}%</span>
                    </div>
                    <Progress value={selectedSystemData.uptime} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Last 30 days</span>
                      <span>{selectedSystemData.type}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Thermometer className="w-5 h-5" />
                    <span>Temperature</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {selectedSystemData.temperature.toFixed(3)}
                    </div>
                    <div className="text-sm text-muted-foreground mb-4">Kelvin</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Operating Range</span>
                        <span>0.005 - 0.020 K</span>
                      </div>
                      <Progress 
                        value={((selectedSystemData.temperature - 0.005) / 0.015) * 100} 
                        className="h-1"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Gauge className="w-5 h-5" />
                    <span>Quantum Fidelity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {(selectedSystemData.fidelity * 100).toFixed(2)}%
                    </div>
                    <div className="text-sm text-muted-foreground mb-4">Two-qubit gate fidelity</div>
                    <div className="flex items-center justify-center space-x-2 text-sm">
                      {selectedSystemData.fidelity > 0.99 ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span>Target: {'>'}99%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Quantum Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Qubits:</span>
                      <span className="ml-2">{selectedSystemData.qubits}</span>
                    </div>
                    <div>
                      <span className="font-medium">Connectivity:</span>
                      <span className="ml-2">{selectedSystemData.connectivity}%</span>
                    </div>
                    <div>
                      <span className="font-medium">Coherence Time:</span>
                      <span className="ml-2">{selectedSystemData.coherenceTime.toFixed(1)} μs</span>
                    </div>
                    <div>
                      <span className="font-medium">Gate Time:</span>
                      <span className="ml-2">{selectedSystemData.gateTime.toFixed(1)} ns</span>
                    </div>
                    <div>
                      <span className="font-medium">Readout Fidelity:</span>
                      <span className="ml-2">{(selectedSystemData.readoutFidelity * 100).toFixed(1)}%</span>
                    </div>
                    <div>
                      <span className="font-medium">Crosstalk:</span>
                      <span className="ml-2">{(selectedSystemData.crosstalk * 100).toFixed(2)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {selectedSystemMetrics && (
                <Card>
                  <CardHeader>
                    <CardTitle>System Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>CPU Usage</span>
                        <span>{selectedSystemMetrics.cpuUsage.toFixed(1)}%</span>
                      </div>
                      <Progress value={selectedSystemMetrics.cpuUsage} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Memory Usage</span>
                        <span>{selectedSystemMetrics.memoryUsage.toFixed(1)}%</span>
                      </div>
                      <Progress value={selectedSystemMetrics.memoryUsage} className="h-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm pt-2">
                      <div>
                        <span className="font-medium">Queue Depth:</span>
                        <span className="ml-2">{selectedSystemMetrics.queueDepth}</span>
                      </div>
                      <div>
                        <span className="font-medium">Network Latency:</span>
                        <span className="ml-2">{selectedSystemMetrics.networkLatency.toFixed(1)} ms</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Error Rates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Single Qubit Gate Error</span>
                        <span className="font-medium">{(selectedSystemData.errorRate * 100).toFixed(3)}%</span>
                      </div>
                      <Progress value={(selectedSystemData.errorRate / 0.01) * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Two Qubit Gate Error</span>
                        <span className="font-medium">{((1 - selectedSystemData.fidelity) * 100).toFixed(3)}%</span>
                      </div>
                      <Progress value={((1 - selectedSystemData.fidelity) / 0.05) * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Readout Error</span>
                        <span className="font-medium">{((1 - selectedSystemData.readoutFidelity) * 100).toFixed(2)}%</span>
                      </div>
                      <Progress value={((1 - selectedSystemData.readoutFidelity) / 0.1) * 100} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Timing Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>T1 (Relaxation Time):</span>
                      <span className="font-medium">{(selectedSystemData.coherenceTime * 0.8).toFixed(1)} μs</span>
                    </div>
                    <div className="flex justify-between">
                      <span>T2 (Coherence Time):</span>
                      <span className="font-medium">{selectedSystemData.coherenceTime.toFixed(1)} μs</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Single Gate Time:</span>
                      <span className="font-medium">{(selectedSystemData.gateTime * 0.5).toFixed(1)} ns</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Two Gate Time:</span>
                      <span className="font-medium">{selectedSystemData.gateTime.toFixed(1)} ns</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Readout Time:</span>
                      <span className="font-medium">{(selectedSystemData.gateTime * 10).toFixed(0)} ns</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="jobs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Job Queue Status</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedSystemMetrics && (
                  <div className="grid grid-cols-3 gap-4 text-center mb-6">
                    <div>
                      <div className="text-2xl font-bold text-primary">{selectedSystemMetrics.queueDepth}</div>
                      <div className="text-sm text-muted-foreground">Queued</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{selectedSystemMetrics.jobsCompleted}</div>
                      <div className="text-sm text-muted-foreground">Completed Today</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{selectedSystemMetrics.averageJobTime.toFixed(0)}s</div>
                      <div className="text-sm text-muted-foreground">Avg Job Time</div>
                    </div>
                  </div>
                )}
                <div className="text-sm text-muted-foreground">
                  Job queue and execution statistics are updated in real-time.
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calibration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Calibration Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Last Calibration:</span>
                    <span className="font-medium">
                      {new Date(selectedSystemData.calibrationDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Next Calibration:</span>
                    <span className="font-medium text-primary">
                      {new Date(new Date(selectedSystemData.calibrationDate).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3">Calibration Parameters</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span>Frequency Drift:</span>
                        <span className="ml-2 font-medium">±2.3 kHz</span>
                      </div>
                      <div>
                        <span>Amplitude Stability:</span>
                        <span className="ml-2 font-medium">0.02%</span>
                      </div>
                      <div>
                        <span>Phase Stability:</span>
                        <span className="ml-2 font-medium">±0.8°</span>
                      </div>
                      <div>
                        <span>Thermal Drift:</span>
                        <span className="ml-2 font-medium">0.1 mK/hr</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}