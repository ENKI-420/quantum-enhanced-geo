import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { toast } from 'sonner'
import { 
  ShieldCheck, 
  Warning, 
  Activity, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Target
} from '@phosphor-icons/react'

interface SyndromeData {
  id: string
  timestamp: number
  qubitId: number
  errorType: 'bit-flip' | 'phase-flip' | 'depolarizing' | 'coherence'
  syndrome: string
  corrected: boolean
  confidence: number
  detectionLatency: number
}

interface ErrorCorrectionStats {
  totalErrors: number
  correctedErrors: number
  uncorrectedErrors: number
  averageLatency: number
  errorRate: number
  fidelityImprovement: number
  codeDistance: number
  thresholdErrors: number
}

interface LogicalQubitState {
  id: number
  fidelity: number
  errorRate: number
  lastCorrection: number
  syndromeHistory: SyndromeData[]
  stabilizers: {
    x: boolean[]
    z: boolean[]
  }
}

export function QuantumErrorCorrection() {
  const [isMonitoring, setIsMonitoring] = useKV('qec-monitoring', false)
  const [syndromes, setSyndromes] = useKV<SyndromeData[]>('qec-syndromes', [])
  const [stats, setStats] = useKV<ErrorCorrectionStats>('qec-stats', {
    totalErrors: 0,
    correctedErrors: 0,
    uncorrectedErrors: 0,
    averageLatency: 0,
    errorRate: 0,
    fidelityImprovement: 0,
    codeDistance: 5,
    thresholdErrors: 0
  })
  const [logicalQubits, setLogicalQubits] = useKV<LogicalQubitState[]>('logical-qubits', [])
  const [activeTab, setActiveTab] = useState('live-tracking')

  // Initialize logical qubits
  useEffect(() => {
    if (logicalQubits.length === 0) {
      const initialQubits: LogicalQubitState[] = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        fidelity: 0.99 + Math.random() * 0.009,
        errorRate: Math.random() * 0.001,
        lastCorrection: Date.now() - Math.random() * 10000,
        syndromeHistory: [],
        stabilizers: {
          x: Array.from({ length: 4 }, () => Math.random() > 0.5),
          z: Array.from({ length: 4 }, () => Math.random() > 0.5)
        }
      }))
      setLogicalQubits(initialQubits)
    }
  }, [logicalQubits.length, setLogicalQubits])

  // Live syndrome tracking
  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      // Generate realistic syndrome data
      if (Math.random() < 0.3) { // 30% chance of error detection
        const errorTypes: SyndromeData['errorType'][] = ['bit-flip', 'phase-flip', 'depolarizing', 'coherence']
        const errorType = errorTypes[Math.floor(Math.random() * errorTypes.length)]
        
        const newSyndrome: SyndromeData = {
          id: `syndrome_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: Date.now(),
          qubitId: Math.floor(Math.random() * 8),
          errorType,
          syndrome: generateSyndromePattern(),
          corrected: Math.random() > 0.05, // 95% correction success rate
          confidence: 0.8 + Math.random() * 0.2,
          detectionLatency: 10 + Math.random() * 40 // microseconds
        }

        setSyndromes(current => [newSyndrome, ...current.slice(0, 99)])
        
        // Update stats
        setStats(current => ({
          ...current,
          totalErrors: current.totalErrors + 1,
          correctedErrors: current.correctedErrors + (newSyndrome.corrected ? 1 : 0),
          uncorrectedErrors: current.uncorrectedErrors + (newSyndrome.corrected ? 0 : 1),
          averageLatency: (current.averageLatency * current.totalErrors + newSyndrome.detectionLatency) / (current.totalErrors + 1),
          errorRate: calculateErrorRate(current.totalErrors + 1),
          fidelityImprovement: calculateFidelityImprovement(current.correctedErrors + (newSyndrome.corrected ? 1 : 0), current.totalErrors + 1),
          thresholdErrors: current.thresholdErrors + (newSyndrome.corrected ? 0 : 1)
        }))

        // Update logical qubit states
        setLogicalQubits(current => 
          current.map(qubit => 
            qubit.id === newSyndrome.qubitId
              ? {
                  ...qubit,
                  fidelity: newSyndrome.corrected 
                    ? Math.min(0.999, qubit.fidelity + 0.001)
                    : Math.max(0.950, qubit.fidelity - 0.005),
                  errorRate: calculateQubitErrorRate(qubit.errorRate, newSyndrome.corrected),
                  lastCorrection: newSyndrome.corrected ? Date.now() : qubit.lastCorrection,
                  syndromeHistory: [newSyndrome, ...qubit.syndromeHistory.slice(0, 9)],
                  stabilizers: updateStabilizers(qubit.stabilizers, newSyndrome)
                }
              : qubit
          )
        )

        if (!newSyndrome.corrected) {
          toast.error(`Uncorrected error detected on Qubit ${newSyndrome.qubitId}`)
        }
      }
    }, 2000) // Check every 2 seconds

    return () => clearInterval(interval)
  }, [isMonitoring, setSyndromes, setStats, setLogicalQubits])

  const generateSyndromePattern = (): string => {
    return Array.from({ length: 8 }, () => Math.random() > 0.5 ? '1' : '0').join('')
  }

  const calculateErrorRate = (totalErrors: number): number => {
    return totalErrors / (Date.now() / 1000) * 100 // Errors per second * 100
  }

  const calculateFidelityImprovement = (corrected: number, total: number): number => {
    return total > 0 ? (corrected / total) * 100 : 0
  }

  const calculateQubitErrorRate = (currentRate: number, corrected: boolean): number => {
    return corrected 
      ? Math.max(0, currentRate * 0.95)
      : Math.min(0.01, currentRate * 1.1)
  }

  const updateStabilizers = (stabilizers: LogicalQubitState['stabilizers'], syndrome: SyndromeData) => {
    const newStabilizers = { ...stabilizers }
    
    // Update stabilizers based on error type
    if (syndrome.errorType === 'bit-flip') {
      newStabilizers.x = newStabilizers.x.map(() => Math.random() > 0.7)
    } else if (syndrome.errorType === 'phase-flip') {
      newStabilizers.z = newStabilizers.z.map(() => Math.random() > 0.7)
    }
    
    return newStabilizers
  }

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring)
    if (!isMonitoring) {
      toast.success('Quantum error correction monitoring started')
    } else {
      toast.info('Monitoring paused')
    }
  }

  const clearHistory = () => {
    setSyndromes([])
    setStats({
      totalErrors: 0,
      correctedErrors: 0,
      uncorrectedErrors: 0,
      averageLatency: 0,
      errorRate: 0,
      fidelityImprovement: 0,
      codeDistance: 5,
      thresholdErrors: 0
    })
    toast.success('Error correction history cleared')
  }

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <CardTitle>Quantum Error Correction Monitor</CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={toggleMonitoring}
                variant={isMonitoring ? "destructive" : "default"}
                size="sm"
              >
                <Activity className="w-4 h-4 mr-1" />
                {isMonitoring ? 'Stop' : 'Start'} Monitoring
              </Button>
              <Button onClick={clearHistory} variant="outline" size="sm">
                Clear History
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.totalErrors}
              </div>
              <div className="text-sm text-muted-foreground">Total Errors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {stats.correctedErrors}
              </div>
              <div className="text-sm text-muted-foreground">Corrected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {stats.uncorrectedErrors}
              </div>
              <div className="text-sm text-muted-foreground">Uncorrected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">
                {stats.fidelityImprovement.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="live-tracking">Live Syndromes</TabsTrigger>
          <TabsTrigger value="logical-qubits">Logical Qubits</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
          <TabsTrigger value="stabilizers">Stabilizers</TabsTrigger>
        </TabsList>

        <TabsContent value="live-tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Live Syndrome Tracking</span>
                <Badge variant={isMonitoring ? "default" : "secondary"}>
                  {isMonitoring ? 'Active' : 'Paused'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {syndromes.length === 0 ? (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    {isMonitoring ? 'Monitoring for quantum errors...' : 'Start monitoring to track syndromes'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {syndromes.slice(0, 20).map((syndrome) => (
                    <div key={syndrome.id} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {syndrome.corrected ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500" />
                          )}
                          <span className="font-medium">Qubit {syndrome.qubitId}</span>
                          <Badge variant="outline" className="text-xs">
                            {syndrome.errorType}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{syndrome.detectionLatency.toFixed(1)}μs</span>
                          <span>{new Date(syndrome.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground mb-1">Syndrome Pattern</div>
                          <code className="font-mono text-xs bg-muted p-1 rounded">
                            {syndrome.syndrome}
                          </code>
                        </div>
                        <div>
                          <div className="text-muted-foreground mb-1">Confidence</div>
                          <div className="flex items-center space-x-2">
                            <Progress 
                              value={syndrome.confidence * 100} 
                              className="h-2 flex-1" 
                            />
                            <span className="text-xs font-medium">
                              {(syndrome.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logical-qubits" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {logicalQubits.map((qubit) => (
              <Card key={qubit.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">Logical Qubit {qubit.id}</CardTitle>
                    <Badge variant={qubit.fidelity > 0.99 ? "default" : "secondary"}>
                      {(qubit.fidelity * 100).toFixed(2)}% fidelity
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-muted-foreground mb-1">Error Rate</div>
                      <div className="font-medium">
                        {(qubit.errorRate * 100).toFixed(4)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground mb-1">Last Correction</div>
                      <div className="font-medium">
                        {((Date.now() - qubit.lastCorrection) / 1000).toFixed(0)}s ago
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">Recent Syndromes</div>
                    {qubit.syndromeHistory.length === 0 ? (
                      <div className="text-xs text-muted-foreground italic">No recent errors</div>
                    ) : (
                      <div className="space-y-1">
                        {qubit.syndromeHistory.slice(0, 3).map((syndrome) => (
                          <div key={syndrome.id} className="flex items-center justify-between text-xs">
                            <span className="flex items-center space-x-1">
                              {syndrome.corrected ? (
                                <CheckCircle className="w-3 h-3 text-green-500" />
                              ) : (
                                <XCircle className="w-3 h-3 text-red-500" />
                              )}
                              <span>{syndrome.errorType}</span>
                            </span>
                            <span className="text-muted-foreground">
                              {((Date.now() - syndrome.timestamp) / 1000).toFixed(0)}s ago
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="statistics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Correction Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Success Rate</span>
                    <span className="font-medium">{stats.fidelityImprovement.toFixed(1)}%</span>
                  </div>
                  <Progress value={stats.fidelityImprovement} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Average Detection Latency</span>
                    <span className="font-medium">{stats.averageLatency.toFixed(1)}μs</span>
                  </div>
                  <Progress value={Math.min(100, (50 - stats.averageLatency) * 2)} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">
                      {stats.correctedErrors}
                    </div>
                    <div className="text-xs text-muted-foreground">Corrected</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">
                      {stats.uncorrectedErrors}
                    </div>
                    <div className="text-xs text-muted-foreground">Failed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Code Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Code Distance</span>
                  <Badge variant="outline">{stats.codeDistance}</Badge>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Error Threshold</span>
                  <Badge variant={stats.thresholdErrors < 5 ? "default" : "destructive"}>
                    {stats.thresholdErrors}/5
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Physical Error Rate</span>
                  <span className="text-sm font-medium">
                    {(stats.errorRate * 0.01).toFixed(4)}
                  </span>
                </div>

                {stats.thresholdErrors >= 4 && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Approaching error threshold. Consider recalibration.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Error Type Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {['bit-flip', 'phase-flip', 'depolarizing', 'coherence'].map((errorType) => {
                  const count = syndromes.filter(s => s.errorType === errorType).length
                  const percentage = syndromes.length > 0 ? (count / syndromes.length) * 100 : 0
                  
                  return (
                    <div key={errorType} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="capitalize">{errorType.replace('-', ' ')}</span>
                        <span className="font-medium">{count} ({percentage.toFixed(1)}%)</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stabilizers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Stabilizer Generator States</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {logicalQubits.map((qubit) => (
                  <div key={qubit.id} className="border rounded p-3">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">Qubit {qubit.id}</span>
                      <Badge variant="outline">
                        Fidelity: {(qubit.fidelity * 100).toFixed(2)}%
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">X Stabilizers</div>
                        <div className="flex space-x-1">
                          {qubit.stabilizers.x.map((active, idx) => (
                            <div
                              key={idx}
                              className={`w-6 h-6 rounded border-2 flex items-center justify-center text-xs font-mono ${
                                active 
                                  ? 'bg-green-100 border-green-500 text-green-800' 
                                  : 'bg-gray-100 border-gray-300 text-gray-500'
                              }`}
                            >
                              {active ? '1' : '0'}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Z Stabilizers</div>
                        <div className="flex space-x-1">
                          {qubit.stabilizers.z.map((active, idx) => (
                            <div
                              key={idx}
                              className={`w-6 h-6 rounded border-2 flex items-center justify-center text-xs font-mono ${
                                active 
                                  ? 'bg-blue-100 border-blue-500 text-blue-800' 
                                  : 'bg-gray-100 border-gray-300 text-gray-500'
                              }`}
                            >
                              {active ? '1' : '0'}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}