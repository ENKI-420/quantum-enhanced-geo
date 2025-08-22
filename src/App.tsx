import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Toaster } from 'sonner'
import { MolecularViewer } from '@/components/MolecularViewer'
import { QuantumCircuit, QuantumStateVisualizer } from '@/components/QuantumComponents'
import { DrugDiscoveryPipeline } from '@/components/DrugDiscoveryPipeline'
import { PerformanceAnalytics, ROIMetrics } from '@/components/PerformanceAnalytics'
import { ProteinFoldingSimulation } from '@/components/ProteinFolding'
import { CollaborativeWorkspace } from '@/components/CollaborativeWorkspace'
import { NotificationCenter } from '@/components/NotificationSystem'
import { Atom, ChartLine, Cpu, Flask, GitBranch, Zap, Activity, Users } from '@phosphor-icons/react'

// Sample molecular data
const sampleMolecule = {
  atoms: [
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1.4, y: 0, z: 0 },
    { element: 'C', x: 2.1, y: 1.2, z: 0 },
    { element: 'C', x: 1.4, y: 2.4, z: 0 },
    { element: 'C', x: 0, y: 2.4, z: 0 },
    { element: 'C', x: -0.7, y: 1.2, z: 0 },
    { element: 'N', x: 3.5, y: 1.2, z: 0 },
    { element: 'O', x: -2.1, y: 1.2, z: 0 },
    { element: 'H', x: -0.5, y: -0.9, z: 0 },
    { element: 'H', x: 1.9, y: -0.9, z: 0 },
    { element: 'H', x: 1.9, y: 3.3, z: 0 },
    { element: 'H', x: -0.5, y: 3.3, z: 0 }
  ],
  bonds: [
    { from: 0, to: 1, type: 'single' as const },
    { from: 1, to: 2, type: 'double' as const },
    { from: 2, to: 3, type: 'single' as const },
    { from: 3, to: 4, type: 'double' as const },
    { from: 4, to: 5, type: 'single' as const },
    { from: 5, to: 0, type: 'double' as const },
    { from: 2, to: 6, type: 'single' as const },
    { from: 5, to: 7, type: 'single' as const },
    { from: 0, to: 8, type: 'single' as const },
    { from: 1, to: 9, type: 'single' as const },
    { from: 3, to: 10, type: 'single' as const },
    { from: 4, to: 11, type: 'single' as const }
  ]
}

const quantumGates = [
  { type: 'H', qubit: 0 },
  { type: 'H', qubit: 1 },
  { type: 'RY', qubit: 2, rotation: Math.PI / 4 },
  { type: 'CNOT', qubit: 0 },
  { type: 'CNOT', qubit: 1 },
  { type: 'RY', qubit: 3, rotation: Math.PI / 6 }
]

const quantumStates = [
  { state: '0000', amplitude: 0.5, phase: 0 },
  { state: '0001', amplitude: 0.3, phase: Math.PI / 4 },
  { state: '0010', amplitude: 0.2, phase: Math.PI / 2 },
  { state: '0011', amplitude: 0.1, phase: 3 * Math.PI / 4 },
  { state: '1100', amplitude: 0.4, phase: Math.PI },
  { state: '1101', amplitude: 0.25, phase: 5 * Math.PI / 4 },
  { state: '1110', amplitude: 0.15, phase: 3 * Math.PI / 2 },
  { state: '1111', amplitude: 0.08, phase: 7 * Math.PI / 4 }
]

const sampleCompounds = [
  {
    id: '1',
    name: 'Aspirin Derivative QX-117',
    formula: 'C₉H₈O₄',
    bindingAffinity: 2.3,
    quantumScore: 8.7,
    classicalScore: 6.2,
    admetProperties: {
      absorption: 8.5,
      distribution: 7.8,
      metabolism: 6.9,
      excretion: 7.2,
      toxicity: 9.1
    },
    quantumAdvantage: 0.403
  },
  {
    id: '2', 
    name: 'Novel Kinase Inhibitor QM-892',
    formula: 'C₂₂H₁₈N₄O₃',
    bindingAffinity: 0.8,
    quantumScore: 9.2,
    classicalScore: 6.8,
    admetProperties: {
      absorption: 7.9,
      distribution: 8.3,
      metabolism: 7.5,
      excretion: 6.8,
      toxicity: 8.6
    },
    quantumAdvantage: 0.353
  },
  {
    id: '3',
    name: 'Quantum-Optimized Statin QS-445',
    formula: 'C₁₇H₁₉FN₂O₃',
    bindingAffinity: 1.2,
    quantumScore: 9.5,
    classicalScore: 7.1,
    admetProperties: {
      absorption: 9.2,
      distribution: 8.7,
      metabolism: 8.1,
      excretion: 7.9,
      toxicity: 9.3
    },
    quantumAdvantage: 0.338
  },
  {
    id: '4',
    name: 'Neurotropic Compound QN-234',
    formula: 'C₁₅H₁₃NO₂',
    bindingAffinity: 1.8,
    quantumScore: 8.9,
    classicalScore: 6.5,
    admetProperties: {
      absorption: 8.8,
      distribution: 9.1,
      metabolism: 7.3,
      excretion: 8.2,
      toxicity: 8.9
    },
    quantumAdvantage: 0.369
  },
  {
    id: '5',
    name: 'Antimicrobial Peptide QP-678',
    formula: 'C₄₅H₇₂N₁₂O₁₂',
    bindingAffinity: 0.5,
    quantumScore: 9.8,
    classicalScore: 7.4,
    admetProperties: {
      absorption: 7.5,
      distribution: 8.9,
      metabolism: 8.7,
      excretion: 8.1,
      toxicity: 9.5
    },
    quantumAdvantage: 0.324
  }
]

function App() {
  const [activeTab, setActiveTab] = useKV('activeTab', 'overview')
  const [pipelineRunning, setPipelineRunning] = useKV('pipelineRunning', false)
  const [showQuantumProperties, setShowQuantumProperties] = useKV('showQuantumProperties', false)
  const [compounds] = useState(sampleCompounds)

  const roiMetrics = {
    costReduction: 48.3,
    timeToMarket: 3.8,
    successRate: 24.8,
    totalSavings: '$12.4B'
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Atom className="w-8 h-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold">Quantum Molecular Discovery</h1>
                  <p className="text-sm text-muted-foreground">
                    Geometric Deep Learning × Quantum Computing Platform
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <NotificationCenter />
              <Badge variant="outline" className="bg-primary/10">
                <Zap className="w-3 h-3 mr-1" />
                Quantum Advantage: 10.3x
              </Badge>
              <Badge variant="outline" className="bg-secondary/10">
                <Flask className="w-3 h-3 mr-1" />
                1.2M Compounds Analyzed
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <ChartLine className="w-4 h-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="molecular" className="flex items-center space-x-2">
              <Atom className="w-4 h-4" />
              <span>Molecular Viewer</span>
            </TabsTrigger>
            <TabsTrigger value="protein" className="flex items-center space-x-2">
              <Activity className="w-4 h-4" />
              <span>Protein Folding</span>
            </TabsTrigger>
            <TabsTrigger value="quantum" className="flex items-center space-x-2">
              <Cpu className="w-4 h-4" />
              <span>Quantum Circuits</span>
            </TabsTrigger>
            <TabsTrigger value="pipeline" className="flex items-center space-x-2">
              <GitBranch className="w-4 h-4" />
              <span>Drug Pipeline</span>
            </TabsTrigger>
            <TabsTrigger value="workspace" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Team Workspace</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <ChartLine className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Atom className="w-5 h-5 text-primary" />
                    <span>Molecular Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Quantum-enhanced geometric deep learning for molecular property prediction
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Prediction Accuracy</span>
                      <span className="text-sm font-medium">94.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Processing Speed</span>
                      <span className="text-sm font-medium">10.3x faster</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Cpu className="w-5 h-5 text-secondary" />
                    <span>Quantum Computing</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Variational quantum eigensolvers and graph neural networks
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Quantum Qubits</span>
                      <span className="text-sm font-medium">127 IBM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Circuit Depth</span>
                      <span className="text-sm font-medium">45 layers</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Flask className="w-5 h-5 text-accent" />
                    <span>Drug Discovery</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    End-to-end pipeline from screening to clinical validation
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Success Rate</span>
                      <span className="text-sm font-medium">68% clinical</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Time Reduction</span>
                      <span className="text-sm font-medium">-3.2 years</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Separator />

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Key Innovations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Badge className="mt-1">VQE</Badge>
                    <div>
                      <h4 className="font-medium">Variational Quantum Eigensolver</h4>
                      <p className="text-sm text-muted-foreground">
                        Accurate molecular energy calculations with quantum advantage
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Badge className="mt-1">QGNN</Badge>
                    <div>
                      <h4 className="font-medium">Quantum Graph Neural Networks</h4>
                      <p className="text-sm text-muted-foreground">
                        Process molecular graphs with quantum-enhanced learning
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Badge className="mt-1">QAOA</Badge>
                    <div>
                      <h4 className="font-medium">Quantum Approximate Optimization</h4>
                      <p className="text-sm text-muted-foreground">
                        Optimize molecular conformations and drug-target interactions
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Market Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">$50B+</div>
                      <div className="text-sm text-muted-foreground">Pharma R&D Market</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">10x</div>
                      <div className="text-sm text-muted-foreground">Screening Speed</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Revenue Model</span>
                      <span className="text-sm font-medium">Platform + SaaS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Target Customers</span>
                      <span className="text-sm font-medium">Big Pharma + Biotech</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">3-Year Valuation</span>
                      <span className="text-sm font-medium">$100M+</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="molecular" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">3D Molecular Visualization</h2>
              <Button
                variant="outline"
                onClick={() => setShowQuantumProperties(!showQuantumProperties)}
              >
                {showQuantumProperties ? 'Hide' : 'Show'} Quantum Properties
              </Button>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Aspirin Derivative QX-117</CardTitle>
                    <p className="text-sm text-muted-foreground scientific-mono">C₉H₈O₄</p>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96">
                      <MolecularViewer 
                        molecule={sampleMolecule} 
                        showQuantumProperties={showQuantumProperties}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Molecular Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Molecular Weight</span>
                      <span className="text-sm font-medium scientific-mono">180.16 g/mol</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">LogP</span>
                      <span className="text-sm font-medium">1.19</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Binding Affinity</span>
                      <span className="text-sm font-medium">2.3 nM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">TPSA</span>
                      <span className="text-sm font-medium">63.6 Ų</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Quantum Score</span>
                      <Badge>8.7/10</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quantum Enhancement</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Classical Prediction</span>
                      <span className="text-sm font-medium">6.2/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Quantum Prediction</span>
                      <span className="text-sm font-medium text-primary">8.7/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Improvement</span>
                      <Badge variant="secondary">+40.3%</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="protein" className="space-y-6">
            <ProteinFoldingSimulation />
          </TabsContent>

          <TabsContent value="quantum" className="space-y-6">
            <h2 className="text-2xl font-bold">Quantum Circuit Design</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <QuantumCircuit
                qubits={4}
                gates={quantumGates}
                showMeasurement={true}
              />
              
              <QuantumStateVisualizer amplitudes={quantumStates} />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Quantum Algorithm Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">VQE</div>
                    <div className="text-sm text-muted-foreground">Ground State Energy</div>
                    <div className="text-lg font-medium">-156.4 Ha</div>
                  </div>
                  
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-secondary">QAOA</div>
                    <div className="text-sm text-muted-foreground">Optimization Depth</div>
                    <div className="text-lg font-medium">p = 12</div>
                  </div>
                  
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-accent">Fidelity</div>
                    <div className="text-sm text-muted-foreground">State Preparation</div>
                    <div className="text-lg font-medium">98.7%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pipeline" className="space-y-6">
            <h2 className="text-2xl font-bold">Drug Discovery Pipeline</h2>
            
            <DrugDiscoveryPipeline
              compounds={compounds}
              isRunning={pipelineRunning}
              onStart={() => setPipelineRunning(true)}
              onPause={() => setPipelineRunning(false)}
              onReset={() => setPipelineRunning(false)}
            />
          </TabsContent>

          <TabsContent value="workspace" className="space-y-6">
            <CollaborativeWorkspace />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Performance Analytics</h2>
            
            <PerformanceAnalytics />
            
            <Separator />
            
            <ROIMetrics metrics={roiMetrics} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App