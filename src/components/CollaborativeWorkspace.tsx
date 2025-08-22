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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ActivityFeed } from '@/components/NotificationSystem'
import { SharedDocumentEditor } from '@/components/SharedDocumentEditor'
import { VideoCall, MeetingScheduler } from '@/components/VideoChat'
import MeetingTranscription from '@/components/MeetingTranscription'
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
  Eye,
  VideoCamera,
  Phone,
  MonitorSpeaker,
  CalendarCheck,
  Record,
  UserPlus,
  Robot,
  Brain,
  Atom,
  DownloadSimple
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

interface UpcomingMeeting {
  id: string
  title: string
  time: string
  duration: number
  participants: string[]
  type: 'scheduled' | 'recurring' | 'ad-hoc'
  meetingLink: string
  hasRecording?: boolean
}

interface MeetingRoom {
  id: string
  name: string
  isActive: boolean
  participants: number
  maxCapacity: number
  topic: string
  startTime: string
  isRecording: boolean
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

const upcomingMeetings: UpcomingMeeting[] = [
  {
    id: '1',
    title: 'Weekly Research Sync',
    time: 'Today, 3:00 PM',
    duration: 60,
    participants: ['SC', 'MR', 'EW', 'JP', 'LT'],
    type: 'recurring',
    meetingLink: 'https://meet.quantum.agiledefense.com/weekly-sync',
    hasRecording: true
  },
  {
    id: '2',
    title: 'Quantum Algorithm Review',
    time: 'Tomorrow, 10:00 AM',
    duration: 90,
    participants: ['SC', 'MR', 'DK'],
    type: 'scheduled',
    meetingLink: 'https://meet.quantum.agiledefense.com/quantum-review'
  },
  {
    id: '3',
    title: 'Clinical Trial Planning',
    time: 'Friday, 2:00 PM',
    duration: 120,
    participants: ['SC', 'LT', 'EW'],
    type: 'scheduled',
    meetingLink: 'https://meet.quantum.agiledefense.com/clinical-planning'
  },
  {
    id: '4',
    title: 'Breakthrough Discussion - VQE Results',
    time: 'Monday, 9:00 AM',
    duration: 90,
    participants: ['SC', 'MR', 'EW', 'DK'],
    type: 'ad-hoc',
    meetingLink: 'https://meet.quantum.agiledefense.com/breakthrough-vqe',
    hasRecording: true
  },
  {
    id: '5',
    title: 'Molecular Discovery Pipeline Demo',
    time: 'Wednesday, 4:00 PM',
    duration: 60,
    participants: ['SC', 'MR', 'EW', 'JP', 'LT', 'DK'],
    type: 'scheduled',
    meetingLink: 'https://meet.quantum.agiledefense.com/pipeline-demo',
    hasRecording: true
  }
]

const meetingRooms: MeetingRoom[] = [
  {
    id: '1',
    name: 'Quantum Lab',
    isActive: true,
    participants: 4,
    maxCapacity: 8,
    topic: 'Molecular Property Prediction',
    startTime: '2:30 PM',
    isRecording: true
  },
  {
    id: '2',
    name: 'Discovery Hub',
    isActive: true,
    participants: 2,
    maxCapacity: 6,
    topic: 'Drug-Target Interactions',
    startTime: '2:45 PM',
    isRecording: false
  },
  {
    id: '3',
    name: 'Clinical Conference',
    isActive: false,
    participants: 0,
    maxCapacity: 12,
    topic: 'Available',
    startTime: '',
    isRecording: false
  }
]

export function CollaborativeWorkspace() {
  const [activeProject, setActiveProject] = useKV('activeWorkspaceProject', '1')
  const [newDiscussion, setNewDiscussion] = useState('')
  const [discussionTopic, setDiscussionTopic] = useState('')
  const [isInMeeting, setIsInMeeting] = useKV('isInMeeting', false)
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)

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

  const handleJoinMeeting = (roomId: string) => {
    setSelectedRoom(roomId)
    setIsInMeeting(true)
    toast.success('Joined meeting successfully!')
  }

  const handleEndMeeting = () => {
    setIsInMeeting(false)
    setSelectedRoom(null)
    toast.success('Left meeting')
  }

  const handleScheduleMeeting = (meeting: any) => {
    // Handle meeting scheduling
    toast.success(`Meeting "${meeting.title}" scheduled successfully!`)
  }

  const startInstantMeeting = () => {
    setSelectedRoom('instant-' + Date.now())
    setIsInMeeting(true)
    toast.success('Instant meeting started!')
  }

  const currentProject = projects.find(p => p.id === activeProject)

  // If in meeting, show video call interface
  if (isInMeeting) {
    return (
      <VideoCall
        onEndCall={handleEndMeeting}
      />
    )
  }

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
          <Badge variant="outline" className="bg-blue-50">
            <VideoCamera className="w-3 h-3 mr-1" />
            {meetingRooms.filter(r => r.isActive).length} active meetings
          </Badge>
          <Button onClick={startInstantMeeting}>
            <VideoCamera className="w-4 h-4 mr-2" />
            Start Meeting
          </Button>
          <Button variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="transcripts">AI Transcripts</TabsTrigger>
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

                <div className="flex items-center justify-between">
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
                  <Button size="sm" onClick={startInstantMeeting}>
                    <VideoCamera className="w-4 h-4 mr-2" />
                    Team Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Meeting Rooms Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MonitorSpeaker className="w-5 h-5 text-primary" />
                <span>Active Meeting Rooms</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-3">
                {meetingRooms.map(room => (
                  <div key={room.id} className={`p-3 border rounded-lg ${room.isActive ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{room.name}</h4>
                      {room.isRecording && (
                        <Badge className="bg-red-100 text-red-800 text-xs">
                          <Record className="w-3 h-3 mr-1" />
                          Recording
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>{room.topic}</p>
                      <div className="flex justify-between">
                        <span>{room.participants}/{room.maxCapacity} people</span>
                        {room.isActive && <span>Started {room.startTime}</span>}
                      </div>
                    </div>
                    
                    <Button 
                      size="sm" 
                      variant={room.isActive ? "default" : "outline"}
                      className="w-full mt-2"
                      onClick={() => handleJoinMeeting(room.id)}
                    >
                      {room.isActive ? 'Join' : 'Start'} Meeting
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Meetings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <span>Upcoming Meetings</span>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Schedule Quantum Discovery Team Meeting</DialogTitle>
                    </DialogHeader>
                    <MeetingScheduler onScheduleMeeting={handleScheduleMeeting} />
                  </DialogContent>
                </Dialog>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Quick Meeting Suggestions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
                <h4 className="text-sm font-medium text-blue-900 flex items-center space-x-1">
                  <span>💡</span>
                  <span>Smart Meeting Suggestions</span>
                </h4>
                <div className="grid gap-2 md:grid-cols-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start text-left h-auto p-2 border-blue-300 hover:bg-blue-100"
                    onClick={() => {
                      toast.success('Quick sync meeting created for VQE algorithm updates')
                    }}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-medium">VQE Algorithm Update</p>
                      <p className="text-xs text-muted-foreground">15% accuracy improvement needs discussion</p>
                    </div>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="justify-start text-left h-auto p-2 border-blue-300 hover:bg-blue-100"
                    onClick={() => {
                      toast.success('Breakthrough meeting scheduled for novel compound discovery')
                    }}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-medium">Compound QS-445 Results</p>
                      <p className="text-xs text-muted-foreground">Exceptional ADMET properties discovered</p>
                    </div>
                  </Button>
                </div>
              </div>

              {upcomingMeetings.map(meeting => (
                <div key={meeting.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-sm">{meeting.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {meeting.type}
                      </Badge>
                      {meeting.hasRecording && (
                        <Badge variant="secondary" className="text-xs">
                          <Record className="w-3 h-3 mr-1" />
                          Recorded
                        </Badge>
                      )}
                      {meeting.title.includes('Breakthrough') && (
                        <Badge className="text-xs bg-yellow-600">
                          🚨 Urgent
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>{meeting.time}</span>
                      <span>{meeting.duration} min</span>
                      <div className="flex -space-x-1">
                        {meeting.participants.slice(0, 3).map(avatar => (
                          <Avatar key={avatar} className="w-5 h-5 border border-background">
                            <AvatarFallback className="text-xs">{avatar}</AvatarFallback>
                          </Avatar>
                        ))}
                        {meeting.participants.length > 3 && (
                          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs">
                            +{meeting.participants.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <CalendarCheck className="w-4 h-4" />
                    </Button>
                    <Button size="sm" onClick={() => handleJoinMeeting(meeting.id)}>
                      <VideoCamera className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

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

        <TabsContent value="meetings" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Video Meetings</h3>
            <div className="flex items-center space-x-2">
              <Button onClick={startInstantMeeting}>
                <VideoCamera className="w-4 h-4 mr-2" />
                Start Instant Meeting
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Meeting
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Schedule Quantum Discovery Team Meeting</DialogTitle>
                  </DialogHeader>
                  <MeetingScheduler onScheduleMeeting={handleScheduleMeeting} />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Active Meeting Rooms */}
          <Card>
            <CardHeader>
              <CardTitle>Meeting Rooms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {meetingRooms.map(room => (
                  <div key={room.id} className={`p-4 border-2 rounded-lg transition-colors ${
                    room.isActive 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{room.name}</h4>
                      <div className="flex items-center space-x-1">
                        {room.isActive && (
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        )}
                        {room.isRecording && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            <Record className="w-3 h-3 mr-1" />
                            REC
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-muted-foreground">{room.topic}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Participants:</span>
                        <span className="font-medium">
                          {room.participants}/{room.maxCapacity}
                        </span>
                      </div>
                      
                      {room.isActive && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Started:</span>
                          <span className="font-medium">{room.startTime}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button 
                        className="flex-1"
                        variant={room.isActive ? "default" : "outline"}
                        onClick={() => handleJoinMeeting(room.id)}
                      >
                        {room.isActive ? (
                          <>
                            <Phone className="w-4 h-4 mr-2" />
                            Join Meeting
                          </>
                        ) : (
                          <>
                            <VideoCamera className="w-4 h-4 mr-2" />
                            Start Meeting
                          </>
                        )}
                      </Button>
                      
                      {room.isActive && (
                        <Button variant="ghost" size="sm">
                          <UserPlus className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Scheduled Meetings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Scheduled Meetings</span>
                <Badge variant="outline" className="bg-green-50">
                  <Calendar className="w-3 h-3 mr-1" />
                  {upcomingMeetings.length} upcoming
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingMeetings.map(meeting => (
                  <div key={meeting.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium">{meeting.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {meeting.type}
                        </Badge>
                        {meeting.hasRecording && (
                          <Badge variant="secondary" className="text-xs">
                            <Record className="w-3 h-3 mr-1" />
                            Auto-Record
                          </Badge>
                        )}
                        {meeting.title.includes('Breakthrough') && (
                          <Badge className="text-xs bg-red-600">
                            🚨 Critical Discussion
                          </Badge>
                        )}
                        {meeting.title.includes('Demo') && (
                          <Badge className="text-xs bg-blue-600">
                            📊 Platform Demo
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{meeting.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{meeting.duration} minutes</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>Attendees:</span>
                          <div className="flex -space-x-1">
                            {meeting.participants.slice(0, 4).map(avatar => (
                              <Avatar key={avatar} className="w-6 h-6 border border-background">
                                <AvatarFallback className="text-xs">{avatar}</AvatarFallback>
                              </Avatar>
                            ))}
                            {meeting.participants.length > 4 && (
                              <div className="w-6 h-6 rounded-full bg-muted border border-background flex items-center justify-center text-xs">
                                +{meeting.participants.length - 4}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Meeting Context */}
                      <div className="mt-2 text-xs text-muted-foreground">
                        {meeting.title.includes('VQE') && (
                          <span>🔬 Focus: Variational quantum eigensolver optimization results</span>
                        )}
                        {meeting.title.includes('Pipeline') && (
                          <span>🧪 Focus: Molecular discovery workflow and compound screening</span>
                        )}
                        {meeting.title.includes('Clinical') && (
                          <span>⚕️ Focus: Clinical validation strategy and trial planning</span>
                        )}
                        {meeting.title.includes('Quantum Algorithm') && (
                          <span>⚛️ Focus: QAOA performance and circuit depth optimization</span>
                        )}
                        {meeting.title.includes('Weekly') && (
                          <span>👥 Focus: Cross-team sync and project status updates</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={() => handleJoinMeeting(meeting.id)}>
                        <VideoCamera className="w-4 h-4 mr-2" />
                        Join
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Meeting History & Recordings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Record className="w-5 h-5 text-red-500" />
                  <span>Recent Recordings & AI Transcripts</span>
                </div>
                <Badge variant="outline" className="bg-blue-50">
                  <Robot className="w-3 h-3 mr-1" />
                  AI-Enhanced
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { 
                    title: 'Quantum Circuit Optimization Review', 
                    date: 'Yesterday 2:00 PM', 
                    duration: '1h 23m', 
                    size: '156 MB',
                    transcriptConfidence: 94,
                    quantumInsights: 5,
                    actionItems: 3
                  },
                  { 
                    title: 'Weekly Research Sync', 
                    date: 'Monday 3:00 PM', 
                    duration: '45m', 
                    size: '89 MB',
                    transcriptConfidence: 91,
                    quantumInsights: 2,
                    actionItems: 7
                  },
                  { 
                    title: 'VQE Breakthrough Discussion', 
                    date: 'Last Week', 
                    duration: '2h 15m', 
                    size: '278 MB',
                    transcriptConfidence: 96,
                    quantumInsights: 8,
                    actionItems: 4
                  },
                ].map((recording, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center relative">
                        <Record className="w-6 h-6 text-red-600" />
                        <Badge className="absolute -top-1 -right-1 bg-blue-600 text-xs">
                          AI
                        </Badge>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{recording.title}</h4>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>{recording.date}</span>
                          <span>{recording.duration}</span>
                          <span>{recording.size}</span>
                        </div>
                        <div className="flex items-center space-x-3 mt-1">
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                            {recording.transcriptConfidence}% accuracy
                          </Badge>
                          <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700">
                            {recording.quantumInsights} quantum insights
                          </Badge>
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            {recording.actionItems} action items
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" title="View AI Transcript">
                        <Robot className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Download Recording">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Share">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transcripts" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">AI Meeting Transcripts</h3>
              <p className="text-muted-foreground">
                Automated transcription with quantum discovery insights and action items
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-green-50">
                <Brain className="w-3 h-3 mr-1" />
                AI-Enhanced Analysis
              </Badge>
              <Button onClick={() => {
                toast.success('Live transcription enabled for all future meetings')
              }}>
                <Robot className="w-4 h-4 mr-2" />
                Enable Auto-Transcription
              </Button>
            </div>
          </div>

          {/* Live Transcription Interface */}
          <MeetingTranscription
            meetingId="workspace-demo"
            meetingTitle="Quantum Molecular Discovery Research Session"
            isRecording={false}
            participants={teamMembers.slice(0, 5).map(m => m.avatar)}
            onTranscriptionUpdate={(transcript) => {
              // Handle transcript updates
              console.log('Transcript updated:', transcript)
            }}
            onSummaryGenerated={(summary) => {
              // Handle summary generation
              toast.success('Meeting summary generated with AI insights')
              console.log('Summary generated:', summary)
            }}
          />

          {/* Transcription History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Recent Meeting Transcripts</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: 'transcript-1',
                    title: 'Quantum Circuit Optimization Review',
                    date: '2024-01-15 14:00',
                    duration: '1h 23m',
                    participants: ['SC', 'MR', 'DK'],
                    confidence: 94,
                    quantumInsights: 5,
                    actionItems: 3,
                    keyTopics: ['VQE Performance', 'Circuit Depth', 'Decoherence'],
                    status: 'completed'
                  },
                  {
                    id: 'transcript-2', 
                    title: 'VQE Breakthrough Discussion',
                    date: '2024-01-12 09:00',
                    duration: '2h 15m',
                    participants: ['SC', 'MR', 'EW', 'JP'],
                    confidence: 96,
                    quantumInsights: 8,
                    actionItems: 4,
                    keyTopics: ['Binding Affinity', 'ADMET Properties', 'Clinical Impact'],
                    status: 'completed'
                  },
                  {
                    id: 'transcript-3',
                    title: 'Weekly Research Sync',
                    date: '2024-01-08 15:00', 
                    duration: '45m',
                    participants: ['SC', 'MR', 'EW', 'JP', 'LT'],
                    confidence: 91,
                    quantumInsights: 2,
                    actionItems: 7,
                    keyTopics: ['Project Status', 'Resource Allocation', 'Timeline'],
                    status: 'completed'
                  }
                ].map((transcript) => (
                  <div key={transcript.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium">{transcript.title}</h4>
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                            {transcript.confidence}% accuracy
                          </Badge>
                          {transcript.quantumInsights > 5 && (
                            <Badge className="text-xs bg-yellow-600">
                              🚀 High Insight Value
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <span>{new Date(transcript.date).toLocaleDateString()} at {new Date(transcript.date).toLocaleTimeString()}</span>
                          <span>{transcript.duration}</span>
                          <div className="flex -space-x-1">
                            {transcript.participants.map(avatar => (
                              <Avatar key={avatar} className="w-5 h-5 border border-background">
                                <AvatarFallback className="text-xs">{avatar}</AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {transcript.keyTopics.map(topic => (
                            <Badge key={topic} variant="secondary" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>

                        <div className="grid gap-2 md:grid-cols-3 text-sm">
                          <div className="flex items-center space-x-2">
                            <Atom className="w-4 h-4 text-purple-600" />
                            <span>{transcript.quantumInsights} Quantum Insights</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Target className="w-4 h-4 text-blue-600" />
                            <span>{transcript.actionItems} Action Items</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                            <span>Analysis Complete</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="ghost" size="sm" title="View Full Transcript">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="AI Summary">
                          <Brain className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="Export">
                          <DownloadSimple className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="Share">
                          <Share className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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