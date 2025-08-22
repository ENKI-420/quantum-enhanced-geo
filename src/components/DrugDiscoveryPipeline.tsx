import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Play, Pause, RotateCcw, Zap, Beaker, Target } from '@phosphor-icons/react'

interface CompoundData {
  id: string
  name: string
  formula: string
  bindingAffinity: number
  quantumScore: number
  classicalScore: number
  admetProperties: {
    absorption: number
    distribution: number
    metabolism: number
    excretion: number
    toxicity: number
  }
  quantumAdvantage: number
}

interface DrugDiscoveryPipelineProps {
  compounds: CompoundData[]
  isRunning: boolean
  onStart: () => void
  onPause: () => void
  onReset: () => void
}

export function DrugDiscoveryPipeline({ 
  compounds, 
  isRunning, 
  onStart, 
  onPause, 
  onReset 
}: DrugDiscoveryPipelineProps) {
  const averageAdvantage = compounds.reduce((sum, c) => sum + c.quantumAdvantage, 0) / compounds.length

  return (
    <div className="space-y-6">
      {/* Pipeline Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Quantum-Enhanced Drug Discovery Pipeline
            <div className="flex items-center space-x-2">
              <Badge variant={isRunning ? "default" : "secondary"}>
                {isRunning ? "Running" : "Idle"}
              </Badge>
              {isRunning && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Button onClick={onStart} disabled={isRunning} variant="default">
              <Play className="w-4 h-4 mr-2" />
              Start Analysis
            </Button>
            <Button onClick={onPause} disabled={!isRunning} variant="outline">
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
            <Button onClick={onReset} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Separator orientation="vertical" className="h-8" />
            <div className="text-sm text-muted-foreground">
              Quantum Advantage: <span className="font-medium text-accent">
                {(averageAdvantage * 100).toFixed(1)}% improvement
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Stages */}
      <div className="grid gap-4 md:grid-cols-3">
        <PipelineStage
          title="Molecular Screening"
          icon={<Beaker className="w-5 h-5" />}
          description="Quantum-enhanced molecular property prediction"
          progress={isRunning ? 85 : 0}
          status={isRunning ? "active" : "pending"}
          metrics={{
            "Compounds Analyzed": "1.2M",
            "Speed Improvement": "10.3x",
            "False Positives": "-47%"
          }}
        />
        
        <PipelineStage
          title="ADMET Optimization"
          icon={<Target className="w-5 h-5" />}
          description="Absorption, Distribution, Metabolism, Excretion, Toxicity analysis"
          progress={isRunning ? 65 : 0}
          status={isRunning ? "active" : "pending"}
          metrics={{
            "Properties Optimized": "5/5",
            "Toxicity Reduction": "32%",
            "Bioavailability": "+25%"
          }}
        />
        
        <PipelineStage
          title="Clinical Validation"
          icon={<Zap className="w-5 h-5" />}
          description="Quantum-predicted outcomes vs. experimental validation"
          progress={isRunning ? 35 : 0}
          status={isRunning ? "processing" : "pending"}
          metrics={{
            "Prediction Accuracy": "94.2%",
            "Clinical Success Rate": "68%",
            "Time to Market": "-3.2 years"
          }}
        />
      </div>

      {/* Compound Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Top Candidate Compounds</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="quantum-vs-classical" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="quantum-vs-classical">Quantum vs Classical</TabsTrigger>
              <TabsTrigger value="admet-analysis">ADMET Analysis</TabsTrigger>
            </TabsList>
            
            <TabsContent value="quantum-vs-classical" className="space-y-4">
              {compounds.slice(0, 5).map((compound) => (
                <CompoundComparisonCard key={compound.id} compound={compound} />
              ))}
            </TabsContent>
            
            <TabsContent value="admet-analysis" className="space-y-4">
              {compounds.slice(0, 5).map((compound) => (
                <ADMETAnalysisCard key={compound.id} compound={compound} />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

interface PipelineStageProps {
  title: string
  icon: React.ReactNode
  description: string
  progress: number
  status: 'pending' | 'active' | 'processing' | 'complete'
  metrics: Record<string, string>
}

function PipelineStage({ title, icon, description, progress, status, metrics }: PipelineStageProps) {
  const statusColors = {
    pending: 'text-muted-foreground',
    active: 'text-primary',
    processing: 'text-secondary',
    complete: 'text-accent'
  }

  return (
    <Card className={status === 'active' ? 'quantum-glow' : ''}>
      <CardHeader className="pb-2">
        <CardTitle className={`flex items-center space-x-2 ${statusColors[status]}`}>
          {icon}
          <span>{title}</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        
        <div className="space-y-2">
          {Object.entries(metrics).map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm">
              <span className="text-muted-foreground">{key}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function CompoundComparisonCard({ compound }: { compound: CompoundData }) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-medium">{compound.name}</h4>
          <p className="text-sm text-muted-foreground scientific-mono">{compound.formula}</p>
        </div>
        <Badge variant={compound.quantumAdvantage > 0.2 ? "default" : "secondary"}>
          +{(compound.quantumAdvantage * 100).toFixed(1)}%
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-primary">Quantum Score</div>
          <div className="text-2xl font-bold">{compound.quantumScore.toFixed(2)}</div>
          <Progress value={(compound.quantumScore / 10) * 100} className="h-2" />
        </div>
        
        <div className="space-y-2">
          <div className="text-sm font-medium text-muted-foreground">Classical Score</div>
          <div className="text-2xl font-bold text-muted-foreground">{compound.classicalScore.toFixed(2)}</div>
          <Progress value={(compound.classicalScore / 10) * 100} className="h-2" />
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t">
        <div className="text-sm text-muted-foreground">
          Binding Affinity: <span className="font-medium">{compound.bindingAffinity.toFixed(1)} nM</span>
        </div>
      </div>
    </Card>
  )
}

function ADMETAnalysisCard({ compound }: { compound: CompoundData }) {
  const admetLabels = {
    absorption: 'Absorption',
    distribution: 'Distribution', 
    metabolism: 'Metabolism',
    excretion: 'Excretion',
    toxicity: 'Toxicity'
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-medium">{compound.name}</h4>
          <p className="text-sm text-muted-foreground scientific-mono">{compound.formula}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {Object.entries(compound.admetProperties).map(([key, value]) => (
          <div key={key} className="text-center">
            <div className="text-xs text-muted-foreground mb-1">
              {admetLabels[key as keyof typeof admetLabels]}
            </div>
            <div className="text-lg font-bold">{value.toFixed(1)}</div>
            <Progress value={value * 10} className="h-1 mt-1" />
          </div>
        ))}
      </div>
    </Card>
  )
}