import { useState, useRef, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Play, Pause, RotateClockwise, Zap, Target, Activity } from '@phosphor-icons/react'

interface Atom {
  id: number
  element: string
  x: number
  y: number
  z: number
  residue: string
  residueId: number
  atomType: 'backbone' | 'sidechain' | 'ligand'
}

interface Bond {
  from: number
  to: number
  type: 'single' | 'double' | 'hydrogen' | 'disulfide'
  strength: number
}

interface BindingSite {
  id: string
  name: string
  center: { x: number; y: number; z: number }
  radius: number
  affinity: number
  residues: string[]
}

interface DrugMolecule {
  id: string
  name: string
  atoms: Atom[]
  position: { x: number; y: number; z: number }
  orientation: { x: number; y: number; z: number }
  bindingAffinity: number
}

// Sample protein structure (simplified kinase domain)
const proteinStructure: Atom[] = [
  // Alpha helix 1
  { id: 1, element: 'C', x: 0, y: 0, z: 0, residue: 'ALA', residueId: 1, atomType: 'backbone' },
  { id: 2, element: 'N', x: 1.5, y: 0.5, z: 0.2, residue: 'ALA', residueId: 1, atomType: 'backbone' },
  { id: 3, element: 'C', x: 2.8, y: 0.3, z: 0.8, residue: 'LEU', residueId: 2, atomType: 'backbone' },
  { id: 4, element: 'C', x: 4.2, y: 0.7, z: 1.2, residue: 'LEU', residueId: 2, atomType: 'sidechain' },
  { id: 5, element: 'C', x: 4.1, y: 1.5, z: 2.1, residue: 'VAL', residueId: 3, atomType: 'backbone' },
  { id: 6, element: 'C', x: 5.3, y: 2.2, z: 2.8, residue: 'VAL', residueId: 3, atomType: 'sidechain' },
  
  // Beta sheet
  { id: 7, element: 'C', x: 3.5, y: 3.0, z: 1.5, residue: 'PHE', residueId: 4, atomType: 'backbone' },
  { id: 8, element: 'C', x: 3.2, y: 4.2, z: 0.8, residue: 'PHE', residueId: 4, atomType: 'sidechain' },
  { id: 9, element: 'C', x: 1.8, y: 3.8, z: 1.2, residue: 'GLY', residueId: 5, atomType: 'backbone' },
  { id: 10, element: 'N', x: 0.6, y: 4.5, z: 0.9, residue: 'ASP', residueId: 6, atomType: 'backbone' },
  { id: 11, element: 'O', x: 0.2, y: 5.2, z: 0.1, residue: 'ASP', residueId: 6, atomType: 'sidechain' },
  
  // Active site residues
  { id: 12, element: 'N', x: 2.5, y: 2.0, z: 3.0, residue: 'LYS', residueId: 7, atomType: 'sidechain' },
  { id: 13, element: 'S', x: 3.8, y: 1.2, z: 3.5, residue: 'CYS', residueId: 8, atomType: 'sidechain' },
  { id: 14, element: 'O', x: 1.5, y: 2.8, z: 2.2, residue: 'THR', residueId: 9, atomType: 'sidechain' },
]

const bindingSites: BindingSite[] = [
  {
    id: 'atp-site',
    name: 'ATP Binding Site',
    center: { x: 2.5, y: 2.0, z: 2.5 },
    radius: 1.5,
    affinity: 8.9,
    residues: ['LYS7', 'CYS8', 'THR9', 'ASP6']
  },
  {
    id: 'allosteric',
    name: 'Allosteric Site',
    center: { x: 1.2, y: 4.0, z: 1.0 },
    radius: 1.2,
    affinity: 6.4,
    residues: ['PHE4', 'GLY5', 'ASP6']
  }
]

const drugMolecules: DrugMolecule[] = [
  {
    id: 'kinase-inhibitor',
    name: 'Kinase Inhibitor QM-892',
    atoms: [
      { id: 100, element: 'C', x: 0, y: 0, z: 0, residue: 'LIG', residueId: 100, atomType: 'ligand' },
      { id: 101, element: 'N', x: 1.4, y: 0.2, z: 0.3, residue: 'LIG', residueId: 100, atomType: 'ligand' },
      { id: 102, element: 'C', x: 2.3, y: -0.5, z: 0.8, residue: 'LIG', residueId: 100, atomType: 'ligand' },
      { id: 103, element: 'O', x: 2.1, y: -1.8, z: 1.2, residue: 'LIG', residueId: 100, atomType: 'ligand' },
      { id: 104, element: 'F', x: 3.6, y: 0.1, z: 0.9, residue: 'LIG', residueId: 100, atomType: 'ligand' },
    ],
    position: { x: 2.5, y: 2.0, z: 2.5 },
    orientation: { x: 0, y: 0, z: 0 },
    bindingAffinity: 8.9
  }
]

interface ProteinVisualization3DProps {
  protein: Atom[]
  drug?: DrugMolecule
  bindingSites: BindingSite[]
  foldingProgress: number
  showBindingSites: boolean
  selectedSite?: string
}

function ProteinVisualization3D({
  protein,
  drug,
  bindingSites,
  foldingProgress,
  showBindingSites,
  selectedSite
}: ProteinVisualization3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    
    // Clear canvas
    ctx.fillStyle = '#f8fafc'
    ctx.fillRect(0, 0, rect.width, rect.height)
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const scale = 40
    
    // Draw binding sites first (behind atoms)
    if (showBindingSites) {
      bindingSites.forEach(site => {
        const x = centerX + site.center.x * scale
        const y = centerY - site.center.y * scale
        const radius = site.radius * scale
        
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, 2 * Math.PI)
        ctx.fillStyle = selectedSite === site.id ? 'rgba(59, 130, 246, 0.2)' : 'rgba(34, 197, 94, 0.15)'
        ctx.fill()
        ctx.strokeStyle = selectedSite === site.id ? '#3b82f6' : '#22c55e'
        ctx.lineWidth = 2
        ctx.setLineDash([5, 5])
        ctx.stroke()
        ctx.setLineDash([])
        
        // Site label
        ctx.fillStyle = '#374151'
        ctx.font = '12px sans-serif'
        ctx.fillText(site.name, x - radius + 10, y - radius + 20)
      })
    }
    
    // Draw protein bonds (simplified)
    ctx.strokeStyle = '#6b7280'
    ctx.lineWidth = 2
    for (let i = 0; i < protein.length - 1; i++) {
      const atom1 = protein[i]
      const atom2 = protein[i + 1]
      
      if (atom1.residueId === atom2.residueId || Math.abs(atom1.residueId - atom2.residueId) === 1) {
        const x1 = centerX + atom1.x * scale
        const y1 = centerY - atom1.y * scale
        const x2 = centerX + atom2.x * scale
        const y2 = centerY - atom2.y * scale
        
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
    }
    
    // Draw protein atoms
    protein.forEach(atom => {
      const x = centerX + atom.x * scale
      const y = centerY - atom.y * scale
      
      // Atom colors
      let color = '#6b7280'
      switch (atom.element) {
        case 'C': color = atom.atomType === 'backbone' ? '#374151' : '#4b5563'; break
        case 'N': color = '#3b82f6'; break
        case 'O': color = '#ef4444'; break
        case 'S': color = '#eab308'; break
      }
      
      const radius = atom.atomType === 'backbone' ? 6 : 8
      
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, 2 * Math.PI)
      ctx.fillStyle = color
      ctx.fill()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 1
      ctx.stroke()
      
      // Residue labels for key atoms
      if (atom.atomType === 'sidechain' && ['LYS', 'CYS', 'THR', 'ASP', 'PHE'].includes(atom.residue)) {
        ctx.fillStyle = '#374151'
        ctx.font = '10px sans-serif'
        ctx.fillText(`${atom.residue}${atom.residueId}`, x + 10, y - 10)
      }
    })
    
    // Draw drug molecule if present
    if (drug) {
      drug.atoms.forEach(atom => {
        const x = centerX + (drug.position.x + atom.x) * scale
        const y = centerY - (drug.position.y + atom.y) * scale
        
        let color = '#8b5cf6'
        switch (atom.element) {
          case 'C': color = '#8b5cf6'; break
          case 'N': color = '#3b82f6'; break
          case 'O': color = '#ef4444'; break
          case 'F': color = '#10b981'; break
        }
        
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, 2 * Math.PI)
        ctx.fillStyle = color
        ctx.fill()
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.stroke()
        
        // Glow effect for drug
        ctx.shadowColor = color
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, 2 * Math.PI)
        ctx.fill()
        ctx.shadowBlur = 0
      })
      
      // Drug bonds
      ctx.strokeStyle = '#8b5cf6'
      ctx.lineWidth = 2
      for (let i = 0; i < drug.atoms.length - 1; i++) {
        const atom1 = drug.atoms[i]
        const atom2 = drug.atoms[i + 1]
        const x1 = centerX + (drug.position.x + atom1.x) * scale
        const y1 = centerY - (drug.position.y + atom1.y) * scale
        const x2 = centerX + (drug.position.x + atom2.x) * scale
        const y2 = centerY - (drug.position.y + atom2.y) * scale
        
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
    }
    
    // Folding progress indicator
    ctx.fillStyle = '#374151'
    ctx.font = '14px sans-serif'
    ctx.fillText(`Folding: ${Math.round(foldingProgress)}%`, 10, 25)
    
  }, [protein, drug, bindingSites, foldingProgress, showBindingSites, selectedSite])
  
  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full border rounded-lg bg-gradient-to-br from-slate-50 to-slate-100"
      style={{ width: '100%', height: '100%' }}
    />
  )
}

interface ProteinFoldingSimulationProps {
  className?: string
}

export function ProteinFoldingSimulation({ className = '' }: ProteinFoldingSimulationProps) {
  const [isRunning, setIsRunning] = useKV('folding-simulation-running', false)
  const [foldingProgress, setFoldingProgress] = useKV('folding-progress', 0)
  const [selectedProtein, setSelectedProtein] = useKV('selected-protein', 'kinase')
  const [selectedDrug, setSelectedDrug] = useKV('selected-drug', 'kinase-inhibitor')
  const [showBindingSites, setShowBindingSites] = useKV('show-binding-sites', true)
  const [selectedSite, setSelectedSite] = useKV('selected-binding-site', 'atp-site')
  const [simulationSpeed, setSimulationSpeed] = useKV('simulation-speed', 50)
  const [temperature, setTemperature] = useKV('simulation-temperature', 310)
  
  const [protein] = useState(proteinStructure)
  const [drug, setDrug] = useState<DrugMolecule | undefined>(drugMolecules[0])
  
  // Simulation loop
  useEffect(() => {
    let interval: NodeJS.Timeout
    
    if (isRunning) {
      interval = setInterval(() => {
        setFoldingProgress(prev => {
          const newProgress = prev + (simulationSpeed / 100)
          if (newProgress >= 100) {
            setIsRunning(false)
            return 100
          }
          return newProgress
        })
      }, 100)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, simulationSpeed, setFoldingProgress, setIsRunning])
  
  const handleStart = () => {
    setIsRunning(true)
  }
  
  const handlePause = () => {
    setIsRunning(false)
  }
  
  const handleReset = () => {
    setIsRunning(false)
    setFoldingProgress(0)
  }
  
  const currentSite = bindingSites.find(site => site.id === selectedSite)
  
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-primary" />
            <span>Protein Folding & Drug Binding Simulation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Protein Target</label>
              <Select value={selectedProtein} onValueChange={setSelectedProtein}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kinase">Protein Kinase</SelectItem>
                  <SelectItem value="gpcr">GPCR Receptor</SelectItem>
                  <SelectItem value="ion-channel">Ion Channel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Drug Molecule</label>
              <Select value={selectedDrug} onValueChange={setSelectedDrug}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kinase-inhibitor">Kinase Inhibitor</SelectItem>
                  <SelectItem value="antagonist">GPCR Antagonist</SelectItem>
                  <SelectItem value="channel-blocker">Channel Blocker</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Binding Site</label>
              <Select value={selectedSite} onValueChange={setSelectedSite}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {bindingSites.map(site => (
                    <SelectItem key={site.id} value={site.id}>
                      {site.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end space-x-2">
              <Button onClick={handleStart} disabled={isRunning} className="flex-1">
                <Play className="w-4 h-4 mr-2" />
                Start
              </Button>
              <Button onClick={handlePause} disabled={!isRunning} variant="outline">
                <Pause className="w-4 h-4" />
              </Button>
              <Button onClick={handleReset} variant="outline">
                <RotateClockwise className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Simulation Speed: {simulationSpeed}%
              </label>
              <Slider
                value={[simulationSpeed]}
                onValueChange={([value]) => setSimulationSpeed(value)}
                max={200}
                min={10}
                step={10}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Temperature: {temperature}K
              </label>
              <Slider
                value={[temperature]}
                onValueChange={([value]) => setTemperature(value)}
                max={400}
                min={250}
                step={5}
                className="w-full"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium">Show Binding Sites</label>
              <Button
                variant={showBindingSites ? "default" : "outline"}
                size="sm"
                onClick={() => setShowBindingSites(!showBindingSites)}
              >
                <Target className="w-4 h-4 mr-2" />
                {showBindingSites ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Main Visualization */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>3D Protein Structure & Drug Binding</CardTitle>
              <div className="flex items-center space-x-4">
                <Badge variant={isRunning ? "default" : "secondary"}>
                  {isRunning ? 'Simulating' : 'Paused'}
                </Badge>
                <div className="flex-1">
                  <Progress value={foldingProgress} className="w-full" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ProteinVisualization3D
                  protein={protein}
                  drug={drug}
                  bindingSites={bindingSites}
                  foldingProgress={foldingProgress}
                  showBindingSites={showBindingSites}
                  selectedSite={selectedSite}
                />
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Side Panel */}
        <div className="space-y-6">
          {/* Binding Site Info */}
          {currentSite && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span>{currentSite.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Binding Affinity</span>
                  <Badge>{currentSite.affinity} nM</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Site Radius</span>
                  <span className="text-sm font-medium">{currentSite.radius.toFixed(1)} Å</span>
                </div>
                <Separator />
                <div>
                  <p className="text-sm font-medium mb-2">Key Residues:</p>
                  <div className="flex flex-wrap gap-1">
                    {currentSite.residues.map(residue => (
                      <Badge key={residue} variant="outline" className="text-xs">
                        {residue}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Drug Properties */}
          {drug && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-secondary" />
                  <span>Drug Properties</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-medium">{drug.name}</p>
                  <p className="text-sm text-muted-foreground">C₂₂H₁₈N₄O₃F</p>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-sm">Binding Affinity</span>
                  <span className="text-sm font-medium">{drug.bindingAffinity} nM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Molecular Weight</span>
                  <span className="text-sm font-medium">394.4 g/mol</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">LogP</span>
                  <span className="text-sm font-medium">2.8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">H-Bond Donors</span>
                  <span className="text-sm font-medium">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">H-Bond Acceptors</span>
                  <span className="text-sm font-medium">6</span>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Simulation Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Simulation Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Folding Progress</span>
                <span className="text-sm font-medium">{Math.round(foldingProgress)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">RMSD</span>
                <span className="text-sm font-medium">2.3 Å</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Gyration Radius</span>
                <span className="text-sm font-medium">15.7 Å</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">H-Bonds</span>
                <span className="text-sm font-medium">24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Energy</span>
                <span className="text-sm font-medium">-342.8 kJ/mol</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-sm font-medium">Binding Score</span>
                <Badge variant="secondary">-8.9 kcal/mol</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}