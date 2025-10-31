import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { toast } from 'sonner'
import { Plus, FloppyDisk, Trash } from '@phosphor-icons/react'

interface CustomGene {
  id: string
  name: string
  function: string
  coherence: number
}

export function OrganismDesigner() {
  const [organismName, setOrganismName] = useState('')
  const [organismCategory, setOrganismCategory] = useState('')
  const [organismDescription, setOrganismDescription] = useState('')
  const [genes, setGenes] = useState<CustomGene[]>([])
  const [newGeneName, setNewGeneName] = useState('')
  const [newGeneFunction, setNewGeneFunction] = useState('')
  const [newGeneCoherence, setNewGeneCoherence] = useState([85])
  const [savedOrganisms, setSavedOrganisms] = useKV<any[]>('custom-organisms', [])

  const addGene = () => {
    if (!newGeneName || !newGeneFunction) {
      toast.error('Please provide gene name and function')
      return
    }

    const gene: CustomGene = {
      id: `gene-${Date.now()}`,
      name: newGeneName,
      function: newGeneFunction,
      coherence: newGeneCoherence[0] / 100
    }

    setGenes((current) => [...current, gene])
    setNewGeneName('')
    setNewGeneFunction('')
    setNewGeneCoherence([85])
    toast.success(`Gene "${newGeneName}" added`)
  }

  const removeGene = (id: string) => {
    setGenes((current) => current.filter(g => g.id !== id))
    toast.success('Gene removed')
  }

  const saveOrganism = () => {
    if (!organismName || !organismCategory || genes.length === 0) {
      toast.error('Please provide organism name, category, and at least one gene')
      return
    }

    const customOrganism = {
      id: `custom-${Date.now()}`,
      name: organismName,
      category: organismCategory,
      description: organismDescription,
      genes,
      timestamp: new Date().toISOString()
    }

    setSavedOrganisms((current) => [customOrganism, ...current])
    toast.success(`Organism "${organismName}" saved!`)
    
    setOrganismName('')
    setOrganismCategory('')
    setOrganismDescription('')
    setGenes([])
  }

  const deleteOrganism = (id: string) => {
    setSavedOrganisms((current) => current.filter(o => o.id !== id))
    toast.success('Organism deleted')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Organism Properties</CardTitle>
            <CardDescription>Define the basic characteristics of your organism</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="organism-name">Organism Name</Label>
              <Input
                id="organism-name"
                value={organismName}
                onChange={(e) => setOrganismName(e.target.value)}
                placeholder="e.g., Photon Harvester"
              />
            </div>
            <div>
              <Label htmlFor="organism-category">Category</Label>
              <Input
                id="organism-category"
                value={organismCategory}
                onChange={(e) => setOrganismCategory(e.target.value)}
                placeholder="e.g., Energy Converter"
              />
            </div>
            <div>
              <Label htmlFor="organism-description">Description</Label>
              <Textarea
                id="organism-description"
                value={organismDescription}
                onChange={(e) => setOrganismDescription(e.target.value)}
                placeholder="Describe your organism's purpose and capabilities..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Add Gene</CardTitle>
            <CardDescription>Define genetic components for your organism</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="gene-name">Gene Name</Label>
              <Input
                id="gene-name"
                value={newGeneName}
                onChange={(e) => setNewGeneName(e.target.value)}
                placeholder="e.g., PhotoReceptor"
              />
            </div>
            <div>
              <Label htmlFor="gene-function">Function</Label>
              <Input
                id="gene-function"
                value={newGeneFunction}
                onChange={(e) => setNewGeneFunction(e.target.value)}
                placeholder="e.g., Captures photonic energy"
              />
            </div>
            <div>
              <Label htmlFor="gene-coherence">
                Quantum Coherence: {newGeneCoherence[0]}%
              </Label>
              <Slider
                id="gene-coherence"
                value={newGeneCoherence}
                onValueChange={setNewGeneCoherence}
                min={0}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>
            <Button onClick={addGene} className="w-full gap-2">
              <Plus size={18} />
              Add Gene
            </Button>
          </CardContent>
        </Card>

        {genes.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Current Genes ({genes.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {genes.map((gene) => (
                <div
                  key={gene.id}
                  className="flex items-center justify-between p-3 border rounded-lg bg-card"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{gene.name}</div>
                    <div className="text-xs text-muted-foreground">{gene.function}</div>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {(gene.coherence * 100).toFixed(0)}% coherence
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeGene(gene.id)}
                  >
                    <Trash size={16} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Button
          onClick={saveOrganism}
          className="w-full gap-2"
          size="lg"
          disabled={!organismName || !organismCategory || genes.length === 0}
        >
          <FloppyDisk size={20} />
          Save Organism
        </Button>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Saved Organisms</CardTitle>
            <CardDescription>
              {savedOrganisms.length === 0
                ? 'No custom organisms yet'
                : `${savedOrganisms.length} custom organism${savedOrganisms.length === 1 ? '' : 's'}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {savedOrganisms.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Dna size={48} className="mx-auto mb-4 opacity-30" weight="thin" />
                <p>Create your first custom organism</p>
              </div>
            ) : (
              savedOrganisms.map((organism) => (
                <Card key={organism.id} className="border-2 border-accent/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{organism.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1">
                          {organism.category}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteOrganism(organism.id)}
                      >
                        <Trash size={16} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {organism.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {organism.description}
                      </p>
                    )}
                    <div className="space-y-2">
                      <div className="text-sm font-semibold">
                        Genes ({organism.genes.length}):
                      </div>
                      {organism.genes.map((gene: CustomGene) => (
                        <div key={gene.id} className="text-sm pl-3 border-l-2 border-primary/30">
                          <span className="font-medium">{gene.name}</span>
                          <span className="text-muted-foreground"> - {gene.function}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground mt-3">
                      Created: {new Date(organism.timestamp).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Dna(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size}
      height={props.size}
      fill="currentColor"
      viewBox="0 0 256 256"
      {...props}
    >
      <path d="M200,204.5V232a8,8,0,0,1-16,0V204.5a64.14,64.14,0,0,0-47.5-61.85,95.89,95.89,0,0,1-17,0A64.14,64.14,0,0,0,72,204.5V232a8,8,0,0,1-16,0V204.5a80.17,80.17,0,0,1,45.27-72.2,63.92,63.92,0,0,1,0-8.6A80.17,80.17,0,0,1,56,51.5V24a8,8,0,0,1,16,0V51.5a64.14,64.14,0,0,0,47.5,61.85,95.89,95.89,0,0,1,17,0A64.14,64.14,0,0,0,184,51.5V24a8,8,0,0,1,16,0V51.5a80.17,80.17,0,0,1-45.27,72.2,63.92,63.92,0,0,1,0,8.6A80.17,80.17,0,0,1,200,204.5ZM128,120a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,120Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,200Z" />
    </svg>
  )
}
