import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, ScatterChart, Scatter } from 'recharts'

const performanceData = [
  { time: '0h', quantum: 0, classical: 0 },
  { time: '2h', quantum: 1500, classical: 150 },
  { time: '4h', quantum: 3200, classical: 320 },
  { time: '6h', quantum: 5100, classical: 480 },
  { time: '8h', quantum: 7300, classical: 650 },
  { time: '12h', quantum: 12000, classical: 980 },
  { time: '16h', quantum: 18500, classical: 1200 },
  { time: '20h', quantum: 25000, classical: 1450 },
  { time: '24h', quantum: 32000, classical: 1600 }
]

const accuracyData = [
  { method: 'Classical GNN', accuracy: 67.3, computeTime: 8.2 },
  { method: 'Quantum GNN', accuracy: 94.7, computeTime: 12.5 },
  { method: 'Hybrid Q-GNN', accuracy: 96.2, computeTime: 15.8 },
  { method: 'VQE Enhanced', accuracy: 97.8, computeTime: 18.3 }
]

const molecularPropertyData = [
  { property: 'Binding Affinity', quantum: 94.2, classical: 71.5 },
  { property: 'Solubility', quantum: 89.8, classical: 68.2 },
  { property: 'Toxicity', quantum: 92.1, classical: 74.8 },
  { property: 'Bioavailability', quantum: 87.6, classical: 66.9 },
  { property: 'Metabolic Stability', quantum: 91.3, classical: 69.7 }
]

const quantumAdvantageData = [
  { compounds: 1000, advantage: 15.2 },
  { compounds: 5000, advantage: 28.7 },
  { compounds: 10000, advantage: 42.1 },
  { compounds: 50000, advantage: 67.8 },
  { compounds: 100000, advantage: 89.3 },
  { compounds: 500000, advantage: 156.2 },
  { compounds: 1000000, advantage: 234.5 }
]

export function PerformanceAnalytics() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Compound Screening Speed */}
      <Card>
        <CardHeader>
          <CardTitle>Compound Screening Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="quantum" 
                stroke="oklch(0.35 0.15 240)" 
                strokeWidth={3}
                name="Quantum-Enhanced"
              />
              <Line 
                type="monotone" 
                dataKey="classical" 
                stroke="oklch(0.45 0 0)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Classical Method"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Prediction Accuracy */}
      <Card>
        <CardHeader>
          <CardTitle>Prediction Accuracy Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="method" />
              <YAxis domain={[60, 100]} />
              <Tooltip />
              <Bar 
                dataKey="accuracy" 
                fill="oklch(0.55 0.15 120)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Molecular Property Prediction */}
      <Card>
        <CardHeader>
          <CardTitle>Molecular Property Prediction Accuracy</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={molecularPropertyData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[60, 100]} />
              <YAxis type="category" dataKey="property" width={120} />
              <Tooltip />
              <Legend />
              <Bar 
                dataKey="quantum" 
                fill="oklch(0.35 0.15 240)" 
                name="Quantum GNN"
                radius={[0, 4, 4, 0]}
              />
              <Bar 
                dataKey="classical" 
                fill="oklch(0.45 0 0)" 
                name="Classical GNN"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quantum Advantage Scaling */}
      <Card>
        <CardHeader>
          <CardTitle>Quantum Advantage vs Dataset Size</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart data={quantumAdvantageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                type="number" 
                dataKey="compounds" 
                scale="log" 
                domain={['dataMin', 'dataMax']}
                name="Compounds"
              />
              <YAxis 
                type="number" 
                dataKey="advantage" 
                name="Speed Advantage (%)"
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                formatter={(value, name) => [
                  `${value}${name === 'advantage' ? '%' : ''}`,
                  name === 'compounds' ? 'Compounds' : 'Speed Advantage'
                ]}
              />
              <Scatter 
                name="Quantum Advantage" 
                dataKey="advantage" 
                fill="oklch(0.75 0.12 180)"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

interface ROIMetricsProps {
  metrics: {
    costReduction: number
    timeToMarket: number
    successRate: number
    totalSavings: string
  }
}

export function ROIMetrics({ metrics }: ROIMetricsProps) {
  const roiData = [
    { category: 'R&D Costs', traditional: 2.8, quantum: 1.4, unit: 'Billion USD' },
    { category: 'Time to Market', traditional: 12.5, quantum: 8.2, unit: 'Years' },
    { category: 'Success Rate', traditional: 15.2, quantum: 24.8, unit: 'Percentage' },
    { category: 'Compounds Screened', traditional: 10, quantum: 120, unit: 'Thousands/Day' }
  ]

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Return on Investment Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={roiData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip 
                formatter={(value, name, props) => [
                  `${value} ${props.payload.unit}`,
                  name === 'traditional' ? 'Traditional Method' : 'Quantum-Enhanced'
                ]}
              />
              <Legend />
              <Bar 
                dataKey="traditional" 
                fill="oklch(0.45 0 0)" 
                name="Traditional"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="quantum" 
                fill="oklch(0.35 0.15 240)" 
                name="Quantum-Enhanced"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard
          title="Cost Reduction"
          value={`${metrics.costReduction}%`}
          description="Reduced R&D expenditure"
          trend="positive"
        />
        <MetricCard
          title="Time to Market"
          value={`-${metrics.timeToMarket} years`}
          description="Faster drug development"
          trend="positive"
        />
        <MetricCard
          title="Success Rate"
          value={`${metrics.successRate}%`}
          description="Clinical trial success"
          trend="positive"
        />
        <MetricCard
          title="Total Savings"
          value={metrics.totalSavings}
          description="Projected annual savings"
          trend="positive"
        />
      </div>
    </div>
  )
}

interface MetricCardProps {
  title: string
  value: string
  description: string
  trend: 'positive' | 'negative' | 'neutral'
}

function MetricCard({ title, value, description, trend }: MetricCardProps) {
  const trendColors = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-muted-foreground'
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className={`text-2xl font-bold ${trendColors[trend]}`}>{value}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}