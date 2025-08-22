import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { ActivityFeed } from '@/components/NotificationSystem'
import { SharedDocumentEditor } from '@/components/SharedDocumentEditor'
import { 
  Users, 
  MessageCircle, 
  FileText, 
  Share, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  Calendar,
  Target,
  BarChart3,
  Edit3,
  Eye
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  avatar: string
  status: 'online' | 'offline' | 'busy'
  lastSeen?: string
}

interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'paused' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'critical'
  progress: number
  startDate: string
  targetDate: string
  team: string[]
  compounds: number
  phase: 'discovery' | 'preclinical' | 'phase1' | 'phase2' | 'phase3'
  lastActivity: string
}

interface Discussion {
  id: string
  author: string
  content: string
  timestamp: string
  replies: number
  topic: string
  tags: string[]
}

interface SharedResource {
  id: string
  name: string
  type: 'document' | 'dataset' | 'analysis' | 'protocol'
  author: string
  lastModified: string
  size: string
  shared: boolean
  collaborators: string[]
}

// Sample data
const teamMembers: TeamMember[] = [
  { id: '1', name: 'Dr. Sarah Chen', role: 'Lead Scientist', department: 'Computational Biology', avatar: 'SC', status: 'online' },
  { id: '2', name: 'Dr. Michael Rodriguez', role: 'Quantum Researcher', department: 'Quantum Computing', avatar: 'MR', status: 'online' },
  { id: '3', name: 'Dr. Emily Watson', role: 'Medicinal Chemist', department: 'Drug Discovery', avatar: 'EW', status: 'busy' },
  { id: '4', name: 'Dr. James Park', role: 'Bioinformatics', department: 'Data Science', avatar: 'JP', status: 'offline', lastSeen: '2h ago' },
  { id: '5', name: 'Dr. Lisa Thompson', role: 'Clinical Research', department: 'Clinical Affairs', avatar: 'LT', status: 'online' },
  { id: '6', name: 'Dr. David Kumar', role: 'Protein Specialist', department: 'Structural Biology', avatar: 'DK', status: 'busy' }
]

const projects: Project[] = [
  {
    id: '1',
    name: 'Quantum-Enhanced Kinase Inhibitors',
    description: 'Development of novel kinase inhibitors using quantum molecular dynamics',
    status: 'active',
    priority: 'critical',
    progress: 78,
    startDate: '2024-01-15',
    targetDate: '2024-06-30',
    team: ['1', '2', '3'],
    compounds: 12,
    phase: 'preclinical',
    lastActivity: '2h ago'
  },
  {
    id: '2',
    name: 'Neurotropic Drug Discovery',
    description: 'AI-driven discovery of compounds for neurological disorders',
    status: 'active',
    priority: 'high',
    progress: 45,
    startDate: '2024-02-01',
    targetDate: '2024-08-15',
    team: ['1', '4', '5'],
    compounds: 8,
    phase: 'discovery',
    lastActivity: '4h ago'
  },
  {
    id: '3',
    name: 'Antimicrobial Peptide Platform',
    description: 'Quantum simulation of antimicrobial peptide interactions',
    status: 'active',
    priority: 'medium',
    progress: 92,
    startDate: '2023-11-01',
    targetDate: '2024-03-30',
    team: ['2', '6'],
    compounds: 5,
    phase: 'phase1',
    lastActivity: '1d ago'
  }
]

const discussions: Discussion[] = [
  {
    id: '1',
    author: 'Dr. Sarah Chen',
    content: 'The latest quantum circuit optimization for molecular property prediction shows 15% improvement in binding affinity accuracy. Should we integrate this into the kinase inhibitor project?',
    timestamp: '2h ago',
    replies: 3,
    topic: 'Quantum Algorithm Updates',
    tags: ['quantum', 'optimization', 'binding-affinity']
  },
  {
    id: '2',
    author: 'Dr. Emily Watson',
    content: 'Found interesting SAR patterns in our compound library. The quantum-predicted molecules show consistently better ADMET properties.',
    timestamp: '4h ago',
    replies: 7,
    topic: 'Structure-Activity Relationships',
    tags: ['SAR', 'ADMET', 'molecular-design']
  },
  {
    id: '3',
    author: 'Dr. Michael Rodriguez',
    content: 'IBM Quantum Network access confirmed for next month. We can run larger molecular simulations with 127-qubit systems.',
    timestamp: '6h ago',
    replies: 2,
    topic: 'Hardware Resources',
    tags: ['quantum-hardware', 'IBM', 'simulation']
  }
]

const sharedResources: SharedResource[] = [
  {
    id: '1',
    name: 'Kinase Inhibitor Screening Results',
    type: 'dataset',
    author: 'Dr. Sarah Chen',
    lastModified: '2h ago',
    size: '127 MB',
    shared: true,
    collaborators: ['MR', 'EW', 'JP']
  },
  {
    id: '2',
    name: 'Quantum Circuit Optimization Protocol',
    type: 'protocol',
    author: 'Dr. Michael Rodriguez',
    lastModified: '1d ago',
    size: '2.3 MB',
    shared: true,
    collaborators: ['SC', 'DK']
  },
  {
    id: '3',
    name: 'ADMET Prediction Analysis',
    type: 'analysis',
    author: 'Dr. Emily Watson',
    lastModified: '3h ago',
    size: '45 MB',
    shared: false,
    collaborators: []
  }
]

export function CollaborativeWorkspace() {
  const [activeProject, setActiveProject] = useKV('activeWorkspaceProject', '1')
  const [newDiscussion, setNewDiscussion] = useState('')
  const [discussionTopic, setDiscussionTopic] = useState('')

  const getStatusColor = (status: 'online' | 'offline' | 'busy') => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'busy': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive'
      case 'high': return 'default'
      case 'medium': return 'secondary'
      case 'low': return 'outline'
      default: return 'outline'
    }
  }

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'discovery': return 'bg-blue-100 text-blue-800'
      case 'preclinical': return 'bg-purple-100 text-purple-800'
      case 'phase1': return 'bg-yellow-100 text-yellow-800'
      case 'phase2': return 'bg-orange-100 text-orange-800'
      case 'phase3': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStartDiscussion = () => {
    if (!newDiscussion.trim() || !discussionTopic.trim()) return
    
    toast.success('Discussion started successfully!')
    setNewDiscussion('')
    setDiscussionTopic('')
  }

  const currentProject = projects.find(p => p.id === activeProject)

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Collaborative Research Workspace</h2>
          <p className="text-muted-foreground">
            Real-time collaboration for pharmaceutical research teams
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-50">
            <Users className="w-3 h-3 mr-1" />
            {teamMembers.filter(m => m.status === 'online').length} online
          </Badge>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Active Projects Summary */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Active Projects</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{projects.filter(p => p.status === 'active').length}</div>
                <p className="text-sm text-muted-foreground">
                  {projects.filter(p => p.priority === 'critical').length} critical priority
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-secondary" />
                  <span>Compounds in Pipeline</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {projects.reduce((acc, p) => acc + p.compounds, 0)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Across {projects.length} projects
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5 text-accent" />
                  <span>Team Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{discussions.length}</div>
                <p className="text-sm text-muted-foreground">
                  Active discussions
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Current Project Focus */}
          {currentProject && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Current Project Focus</span>
                  <Badge variant={getPriorityColor(currentProject.priority)}>
                    {currentProject.priority}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{currentProject.name}</h3>
                  <p className="text-muted-foreground">{currentProject.description}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{currentProject.progress}%</span>
                    </div>
                    <Progress value={currentProject.progress} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Phase:</span>
                      <Badge className={getPhaseColor(currentProject.phase)}>
                        {currentProject.phase}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Target Date:</span>
                      <span>{new Date(currentProject.targetDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Team:</span>
                  <div className="flex -space-x-2">
                    {currentProject.team.map(memberId => {
                      const member = teamMembers.find(m => m.id === memberId)
                      return member ? (
                        <Avatar key={member.id} className="w-8 h-8 border-2 border-background">
                          <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                        </Avatar>
                      ) : null
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Activity */}
          <div className="grid gap-6 md:grid-cols-2">
            <ActivityFeed />
            
            <Card>
              <CardHeader>
                <CardTitle>Recent Team Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {discussions.slice(0, 3).map(discussion => (
                  <div key={discussion.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs">
                        {discussion.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-sm">{discussion.author}</span>
                        <Badge variant="outline" className="text-xs">{discussion.topic}</Badge>
                        <span className="text-xs text-muted-foreground">{discussion.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {discussion.content}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs text-muted-foreground">
                          {discussion.replies} replies
                        </span>
                        {discussion.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Research Projects</h3>
            <div className="flex items-center space-x-2">
              <select 
                value={activeProject} 
                onChange={(e) => setActiveProject(e.target.value)}
                className="border rounded px-3 py-1 text-sm"
              >
                {projects.map(project => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6">
            {projects.map(project => (
              <Card key={project.id} className={project.id === activeProject ? 'ring-2 ring-primary' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3">
                      <span>{project.name}</span>
                      <Badge variant={getPriorityColor(project.priority)}>
                        {project.priority}
                      </Badge>
                      <Badge className={getPhaseColor(project.phase)}>
                        {project.phase}
                      </Badge>
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{project.description}</p>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Start Date:</span>
                        <span>{new Date(project.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Target:</span>
                        <span>{new Date(project.targetDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Compounds:</span>
                        <span>{project.compounds}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">Team:</span>
                      <div className="flex -space-x-2">
                        {project.team.map(memberId => {
                          const member = teamMembers.find(m => m.id === memberId)
                          return member ? (
                            <Avatar key={member.id} className="w-6 h-6 border-2 border-background">
                              <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                            </Avatar>
                          ) : null
                        })}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Last activity: {project.lastActivity}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="discussions" className="space-y-6">
          {/* Start New Discussion */}
          <Card>
            <CardHeader>
              <CardTitle>Start New Discussion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Discussion topic..."
                value={discussionTopic}
                onChange={(e) => setDiscussionTopic(e.target.value)}
              />
              <Textarea
                placeholder="What would you like to discuss with your team?"
                value={newDiscussion}
                onChange={(e) => setNewDiscussion(e.target.value)}
                rows={3}
              />
              <Button onClick={handleStartDiscussion} disabled={!newDiscussion.trim() || !discussionTopic.trim()}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Start Discussion
              </Button>
            </CardContent>
          </Card>

          {/* Active Discussions */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Active Discussions</h3>
            {discussions.map(discussion => (
              <Card key={discussion.id}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>
                        {discussion.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium">{discussion.author}</span>
                        <Badge variant="secondary">{discussion.topic}</Badge>
                        <span className="text-sm text-muted-foreground">{discussion.timestamp}</span>
                      </div>
                      <p className="text-sm mb-3">{discussion.content}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {discussion.tags.map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-muted-foreground">
                            {discussion.replies} replies
                          </span>
                          <Button variant="ghost" size="sm">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <SharedDocumentEditor />
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Shared Resources</h3>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Upload Resource
            </Button>
          </div>

          <div className="grid gap-4">
            {sharedResources.map(resource => (
              <Card key={resource.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{resource.name}</h4>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Badge variant="outline" className="text-xs">
                            {resource.type}
                          </Badge>
                          <span>by {resource.author}</span>
                          <span>•</span>
                          <span>{resource.size}</span>
                          <span>•</span>
                          <span>{resource.lastModified}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {resource.shared && (
                        <div className="flex items-center space-x-1">
                          <Share className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-green-600">Shared</span>
                        </div>
                      )}
                      
                      {resource.collaborators.length > 0 && (
                        <div className="flex -space-x-1">
                          {resource.collaborators.map(avatar => (
                            <Avatar key={avatar} className="w-6 h-6 border border-background">
                              <AvatarFallback className="text-xs">{avatar}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      )}
                      
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Research Team</h3>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {teamMembers.map(member => (
              <Card key={member.id}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="font-semibold">{member.avatar}</AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${getStatusColor(member.status)}`} />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium">{member.name}</h4>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                      <p className="text-xs text-muted-foreground">{member.department}</p>
                    </div>
                    
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs">
                        {member.status}
                      </Badge>
                      {member.lastSeen && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {member.lastSeen}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}