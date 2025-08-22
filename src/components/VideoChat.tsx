import { useState, useEffect, useRef } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  VideoCamera,
  VideoCameraSlash,
  Microphone,
  MicrophoneSlash,
  Monitor,
  MonitorSpeaker,
  Phone,
  PhoneSlash,
  Users,
  ChatCircle,
  PaperPlaneTilt,
  Record,
  Calendar,
  Clock,
  Camera,
  Hand,
  DotsThreeVertical,
  UserPlus,
  Upload,
  FileText,
  DownloadSimple,
  CaretUp,
  CaretDown,
  Presentation,
  Robot,
  Brain,
  Waveform
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import MeetingTranscription from '@/components/MeetingTranscription'

interface Participant {
  id: string
  name: string
  role: string
  avatar: string
  isHost: boolean
  videoEnabled: boolean
  audioEnabled: boolean
  isScreenSharing: boolean
  connectionQuality: 'excellent' | 'good' | 'fair' | 'poor'
  handRaised: boolean
}

interface ChatMessage {
  id: string
  sender: string
  content: string
  timestamp: string
  type: 'text' | 'file' | 'link'
  fileName?: string
  fileSize?: string
}

interface Meeting {
  id: string
  title: string
  description: string
  startTime: string
  duration: number
  participants: Participant[]
  isRecording: boolean
  recordingStartTime?: string
  meetingLink: string
  agenda?: string[]
}

// Sample data
const currentUser: Participant = {
  id: 'current-user',
  name: 'Dr. Sarah Chen',
  role: 'Lead Scientist',
  avatar: 'SC',
  isHost: true,
  videoEnabled: true,
  audioEnabled: true,
  isScreenSharing: false,
  connectionQuality: 'excellent',
  handRaised: false
}

const participants: Participant[] = [
  currentUser,
  {
    id: '1',
    name: 'Dr. Michael Rodriguez',
    role: 'Quantum Researcher',
    avatar: 'MR',
    isHost: false,
    videoEnabled: true,
    audioEnabled: true,
    isScreenSharing: false,
    connectionQuality: 'good',
    handRaised: false
  },
  {
    id: '2',
    name: 'Dr. Emily Watson',
    role: 'Medicinal Chemist',
    avatar: 'EW',
    isHost: false,
    videoEnabled: false,
    audioEnabled: true,
    isScreenSharing: false,
    connectionQuality: 'excellent',
    handRaised: true
  },
  {
    id: '3',
    name: 'Dr. James Park',
    role: 'Bioinformatics',
    avatar: 'JP',
    isHost: false,
    videoEnabled: true,
    audioEnabled: true,
    isScreenSharing: true,
    connectionQuality: 'fair',
    handRaised: false
  },
  {
    id: '4',
    name: 'Dr. Lisa Thompson',
    role: 'Clinical Research',
    avatar: 'LT',
    isHost: false,
    videoEnabled: true,
    audioEnabled: false,
    isScreenSharing: false,
    connectionQuality: 'good',
    handRaised: false
  }
]

const chatMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'Dr. Michael Rodriguez',
    content: 'The quantum circuit optimization results are looking promising. Should we discuss the implementation timeline?',
    timestamp: '14:32',
    type: 'text'
  },
  {
    id: '2',
    sender: 'Dr. Emily Watson',
    content: 'ADMET_Analysis_Q1_2024.pdf',
    timestamp: '14:33',
    type: 'file',
    fileName: 'ADMET_Analysis_Q1_2024.pdf',
    fileSize: '2.3 MB'
  },
  {
    id: '3',
    sender: 'Dr. Sarah Chen',
    content: 'Great insights! Let\'s review the binding affinity improvements after this.',
    timestamp: '14:35',
    type: 'text'
  },
  {
    id: '4',
    sender: 'Dr. James Park',
    content: 'I\'m sharing the molecular simulation results on screen now.',
    timestamp: '14:36',
    type: 'text'
  }
]

interface VideoCallProps {
  meeting?: Meeting
  onEndCall?: () => void
}

export function VideoCall({ meeting, onEndCall }: VideoCallProps) {
  const [isVideoEnabled, setIsVideoEnabled] = useKV('videoEnabled', true)
  const [isAudioEnabled, setIsAudioEnabled] = useKV('audioEnabled', true)
  const [isScreenSharing, setIsScreenSharing] = useKV('screenSharing', false)
  const [isRecording, setIsRecording] = useState(false)
  const [showChat, setShowChat] = useKV('showChatPanel', true)
  const [showTranscription, setShowTranscription] = useKV('showTranscriptionPanel', false)
  const [chatMessage, setChatMessage] = useState('')
  const [messages, setMessages] = useState(chatMessages)
  const [participantsList, setParticipantsList] = useState(participants)
  const [layoutMode, setLayoutMode] = useKV('videoLayoutMode', 'grid') // 'grid', 'speaker', 'sidebar'
  const [callDuration, setCallDuration] = useState(0)
  const [sidebarView, setSidebarView] = useState<'chat' | 'transcription'>('chat')
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    // Simulate call duration timer
    intervalRef.current = setInterval(() => {
      setCallDuration(prev => prev + 1)
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const remainingSeconds = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getConnectionColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-500'
      case 'good': return 'text-yellow-500'
      case 'fair': return 'text-orange-500'
      case 'poor': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled)
    toast.success(`Video ${!isVideoEnabled ? 'enabled' : 'disabled'}`)
  }

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled)
    toast.success(`Audio ${!isAudioEnabled ? 'enabled' : 'disabled'}`)
  }

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing)
    toast.success(`Screen sharing ${!isScreenSharing ? 'started' : 'stopped'}`)
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      // Enable transcription when recording starts
      setShowTranscription(true)
    }
    toast.success(`Recording ${!isRecording ? 'started' : 'stopped'} with AI transcription`)
  }

  const raiseHand = () => {
    setParticipantsList(prev => 
      prev.map(p => 
        p.id === currentUser.id 
          ? { ...p, handRaised: !p.handRaised }
          : p
      )
    )
    toast.success(currentUser.handRaised ? 'Hand lowered' : 'Hand raised')
  }

  const sendMessage = () => {
    if (!chatMessage.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser.name,
      content: chatMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }),
      type: 'text'
    }

    setMessages(prev => [...prev, newMessage])
    setChatMessage('')
  }

  const endCall = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    toast.success('Call ended')
    onEndCall?.()
  }

  const inviteParticipant = () => {
    toast.success('Invitation sent')
  }

  return (
    <div className="h-screen bg-black text-white flex">
      {/* Main Video Area */}
      <div className="flex-1 relative">
        {/* Video Grid/Layout */}
        <div className={`h-full p-4 ${
          layoutMode === 'grid' 
            ? 'grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : layoutMode === 'speaker'
            ? 'flex flex-col'
            : 'flex'
        }`}>
          {/* Screen Share Display */}
          {participantsList.some(p => p.isScreenSharing) && layoutMode === 'speaker' && (
            <div className="flex-1 bg-gray-900 rounded-lg relative mb-4">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Monitor className="w-16 h-16 mx-auto mb-4 text-blue-400" />
                  <p className="text-lg font-medium">
                    {participantsList.find(p => p.isScreenSharing)?.name} is sharing screen
                  </p>
                  <p className="text-sm text-gray-400">Molecular Simulation Results</p>
                </div>
              </div>
              <Badge className="absolute top-4 left-4 bg-blue-600">
                <Presentation className="w-3 h-3 mr-1" />
                Screen Share
              </Badge>
            </div>
          )}

          {/* Participant Video Feeds */}
          {participantsList.map(participant => (
            <div 
              key={participant.id}
              className={`relative bg-gray-900 rounded-lg overflow-hidden ${
                layoutMode === 'speaker' && !participant.isScreenSharing
                  ? 'h-24 w-32'
                  : 'aspect-video'
              }`}
            >
              {/* Video Feed Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                {participant.videoEnabled ? (
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                        {participant.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                ) : (
                  <div className="flex items-center justify-center bg-gray-800 w-full h-full">
                    <div className="text-center">
                      <Avatar className="w-12 h-12 mx-auto mb-2">
                        <AvatarFallback className="bg-gray-600">{participant.avatar}</AvatarFallback>
                      </Avatar>
                      <p className="text-sm">{participant.name}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Participant Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{participant.name}</span>
                    {participant.isHost && (
                      <Badge variant="outline" className="text-xs bg-yellow-600 border-yellow-500">
                        Host
                      </Badge>
                    )}
                    {participant.handRaised && (
                      <Hand className="w-4 h-4 text-yellow-400 animate-pulse" />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    {!participant.audioEnabled && (
                      <MicrophoneSlash className="w-4 h-4 text-red-400" />
                    )}
                    {participant.isScreenSharing && (
                      <Monitor className="w-4 h-4 text-blue-400" />
                    )}
                    <div className={`w-2 h-2 rounded-full ${getConnectionColor(participant.connectionQuality)}`} />
                  </div>
                </div>
              </div>

              {/* Current User Indicator */}
              {participant.id === currentUser.id && (
                <div className="absolute top-2 left-2">
                  <Badge className="bg-green-600 text-xs">You</Badge>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call Controls Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="bg-gray-900/95 backdrop-blur-sm rounded-full px-6 py-4 flex items-center justify-center space-x-4 mx-auto w-fit">
            {/* Call Duration */}
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(callDuration)}</span>
            </div>

            <Separator orientation="vertical" className="h-6 bg-gray-600" />

            {/* Video Controls */}
            <Button
              variant={isVideoEnabled ? "default" : "destructive"}
              size="sm"
              onClick={toggleVideo}
              className="rounded-full"
            >
              {isVideoEnabled ? (
                <VideoCamera className="w-4 h-4" />
              ) : (
                <VideoCameraSlash className="w-4 h-4" />
              )}
            </Button>

            <Button
              variant={isAudioEnabled ? "default" : "destructive"}
              size="sm"
              onClick={toggleAudio}
              className="rounded-full"
            >
              {isAudioEnabled ? (
                <Microphone className="w-4 h-4" />
              ) : (
                <MicrophoneSlash className="w-4 h-4" />
              )}
            </Button>

            <Button
              variant={isScreenSharing ? "secondary" : "outline"}
              size="sm"
              onClick={toggleScreenShare}
              className="rounded-full"
            >
              <Monitor className="w-4 h-4" />
            </Button>

            <Button
              variant={isRecording ? "destructive" : "outline"}
              size="sm"
              onClick={toggleRecording}
              className="rounded-full"
            >
              <Record className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={raiseHand}
              className={`rounded-full ${currentUser.handRaised ? 'bg-yellow-600 border-yellow-500' : ''}`}
            >
              <Hand className="w-4 h-4" />
            </Button>

            <Separator orientation="vertical" className="h-6 bg-gray-600" />

            {/* Layout Controls */}
            <div className="flex items-center space-x-1">
              <Button
                variant={layoutMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setLayoutMode('grid')}
                className="text-xs px-2"
              >
                Grid
              </Button>
              <Button
                variant={layoutMode === 'speaker' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setLayoutMode('speaker')}
                className="text-xs px-2"
              >
                Speaker
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6 bg-gray-600" />

            {/* Additional Controls */}
            <Button
              variant="outline"
              size="sm"
              onClick={inviteParticipant}
              className="rounded-full"
            >
              <UserPlus className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowChat(!showChat)}
              className="rounded-full"
            >
              <ChatCircle className="w-4 h-4" />
            </Button>

            <Button
              variant={showTranscription ? "secondary" : "outline"}
              size="sm"
              onClick={() => {
                setShowTranscription(!showTranscription)
                if (!showTranscription) {
                  setSidebarView('transcription')
                  setShowChat(true) // Ensure sidebar is visible
                }
              }}
              className="rounded-full"
              title="AI Transcription"
            >
              <Robot className="w-4 h-4" />
            </Button>

            {/* End Call */}
            <Button
              variant="destructive"
              size="sm"
              onClick={endCall}
              className="rounded-full"
            >
              <PhoneSlash className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute top-4 left-4 flex items-center space-x-3">
            <Badge className="bg-red-600 animate-pulse">
              <Record className="w-3 h-3 mr-1" />
              Recording
            </Badge>
            {showTranscription && (
              <Badge className="bg-blue-600">
                <Robot className="w-3 h-3 mr-1" />
                AI Transcribing
              </Badge>
            )}
          </div>
        )}

        {/* Participants Count */}
        <div className="absolute top-4 right-4">
          <Badge variant="outline" className="bg-gray-900/80 backdrop-blur-sm">
            <Users className="w-3 h-3 mr-1" />
            {participantsList.length} participants
          </Badge>
        </div>
      </div>

      {/* Chat/Transcription Panel */}
      {showChat && (
        <div className="w-96 bg-gray-900 border-l border-gray-800 flex flex-col">
          {/* Panel Header with Tabs */}
          <div className="p-4 border-b border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1">
                <Button
                  variant={sidebarView === 'chat' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setSidebarView('chat')}
                  className="text-xs px-3 py-1"
                >
                  <ChatCircle className="w-3 h-3 mr-1" />
                  Chat
                </Button>
                <Button
                  variant={sidebarView === 'transcription' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setSidebarView('transcription')}
                  className="text-xs px-3 py-1"
                >
                  <Robot className="w-3 h-3 mr-1" />
                  AI Transcript
                  {isRecording && (
                    <Badge className="ml-1 bg-red-600 text-xs animate-pulse">Live</Badge>
                  )}
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChat(false)}
              >
                ×
              </Button>
            </div>
          </div>

          {/* Chat Content */}
          {sidebarView === 'chat' && (
            <>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map(message => (
                    <div key={message.id} className="space-y-1">
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <span className="font-medium">{message.sender}</span>
                        <span>{message.timestamp}</span>
                      </div>
                      
                      {message.type === 'file' ? (
                        <div className="bg-gray-800 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-blue-400" />
                            <div className="flex-1">
                              <p className="text-sm font-medium">{message.fileName}</p>
                              <p className="text-xs text-gray-400">{message.fileSize}</p>
                            </div>
                            <Button variant="ghost" size="sm">
                              <DownloadSimple className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm">{message.content}</p>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="p-4 border-t border-gray-800">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="bg-gray-800 border-gray-700"
                  />
                  <Button size="sm" onClick={sendMessage} disabled={!chatMessage.trim()}>
                    <PaperPlaneTilt className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center space-x-2 mt-2">
                  <Button variant="ghost" size="sm">
                    <Upload className="w-4 h-4" />
                  </Button>
                  <span className="text-xs text-gray-400">Share files or links</span>
                </div>
              </div>
            </>
          )}

          {/* Transcription Content */}
          {sidebarView === 'transcription' && (
            <div className="flex-1 overflow-hidden">
              <div className="h-full">
                <MeetingTranscription
                  meetingId={meeting?.id || 'current-call'}
                  meetingTitle={meeting?.title || 'Quantum Discovery Team Call'}
                  isRecording={isRecording}
                  participants={participantsList.map(p => p.avatar)}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

interface MeetingSchedulerProps {
  onScheduleMeeting?: (meeting: Partial<Meeting>) => void
}

export function MeetingScheduler({ onScheduleMeeting }: MeetingSchedulerProps) {
  const [meetingTitle, setMeetingTitle] = useState('')
  const [meetingDescription, setMeetingDescription] = useState('')
  const [meetingDate, setMeetingDate] = useState('')
  const [meetingTime, setMeetingTime] = useState('')
  const [duration, setDuration] = useState('60')
  const [agenda, setAgenda] = useState('')
  const [meetingType, setMeetingType] = useState('general')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [participants, setParticipants] = useState<string[]>([])
  const [recurring, setRecurring] = useState('none')
  const [priority, setPriority] = useState('medium')

  // Quantum molecular discovery meeting templates
  const meetingTemplates = {
    'quantum-review': {
      title: 'Quantum Algorithm Review',
      description: 'Weekly review of quantum circuit optimization progress and molecular simulation results',
      duration: '90',
      agenda: `Review VQE performance improvements
Analyze QAOA optimization results
Discuss quantum hardware utilization
Plan next week's experiments
Address technical challenges`,
      participants: ['quantum-team', 'computational-team']
    },
    'molecular-discovery': {
      title: 'Molecular Discovery Pipeline Review',
      description: 'Comprehensive review of drug discovery pipeline progress and compound analysis',
      duration: '120',
      agenda: `Review screening results and hit compounds
Analyze ADMET properties and predictions
Discuss protein-drug interaction findings
Evaluate synthesis feasibility
Plan preclinical validation steps`,
      participants: ['discovery-team', 'medicinal-chemistry']
    },
    'clinical-planning': {
      title: 'Clinical Trial Planning Session',
      description: 'Strategic planning for clinical validation of quantum-discovered compounds',
      duration: '150',
      agenda: `Review preclinical data package
Discuss regulatory pathway strategy
Plan Phase I trial design
Review budget and timeline
Address safety considerations`,
      participants: ['clinical-team', 'regulatory-affairs']
    },
    'platform-demo': {
      title: 'Quantum Platform Demo',
      description: 'Demonstration of latest platform features and capabilities to stakeholders',
      duration: '60',
      agenda: `Platform overview and recent updates
Live molecular simulation demonstration
ROI metrics and performance improvements
Q&A and feedback session
Next steps and roadmap`,
      participants: ['all-teams', 'stakeholders']
    },
    'research-sync': {
      title: 'Weekly Research Sync',
      description: 'Cross-functional team synchronization and progress updates',
      duration: '60',
      agenda: `Team progress updates
Compound pipeline status
Resource allocation review
Upcoming deadlines and milestones
Cross-team collaboration opportunities`,
      participants: ['all-teams']
    },
    'breakthrough-discussion': {
      title: 'Scientific Breakthrough Discussion',
      description: 'Deep dive into recent scientific discoveries and their implications',
      duration: '90',
      agenda: `Present breakthrough findings
Analyze scientific implications
Discuss publication strategy
Plan follow-up experiments
Identify collaboration opportunities`,
      participants: ['senior-scientists', 'research-leads']
    }
  }

  const handleTemplateSelect = (templateKey: string) => {
    const template = meetingTemplates[templateKey as keyof typeof meetingTemplates]
    if (template) {
      setMeetingTitle(template.title)
      setMeetingDescription(template.description)
      setDuration(template.duration)
      setAgenda(template.agenda)
      setSelectedTemplate(templateKey)
    }
  }

  const handleSchedule = () => {
    if (!meetingTitle || !meetingDate || !meetingTime) {
      toast.error('Please fill in all required fields')
      return
    }

    const meeting: Partial<Meeting> = {
      title: meetingTitle,
      description: meetingDescription,
      startTime: `${meetingDate}T${meetingTime}`,
      duration: parseInt(duration),
      agenda: agenda.split('\n').filter(item => item.trim()),
      meetingLink: `https://meet.quantum.agiledefense.com/${Date.now()}`,
      // Additional quantum discovery context
      isRecording: meetingType === 'breakthrough-discussion' || meetingType === 'platform-demo',
    }

    onScheduleMeeting?.(meeting)
    toast.success(`${priority === 'high' ? 'High priority ' : ''}Meeting scheduled successfully!`)
    
    // Reset form
    setMeetingTitle('')
    setMeetingDescription('')
    setMeetingDate('')
    setMeetingTime('')
    setDuration('60')
    setAgenda('')
    setSelectedTemplate('')
    setMeetingType('general')
    setParticipants([])
    setRecurring('none')
    setPriority('medium')
  }

  return (
    <Card className="max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Schedule Quantum Discovery Team Meeting</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Create focused meetings for molecular discovery research and quantum algorithm development
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Meeting Templates */}
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center space-x-2">
            <span>Quick Templates</span>
            <Badge variant="secondary" className="text-xs">Recommended</Badge>
          </label>
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(meetingTemplates).map(([key, template]) => (
              <Button
                key={key}
                variant={selectedTemplate === key ? "default" : "outline"}
                className="h-auto p-3 text-left flex-col items-start space-y-1"
                onClick={() => handleTemplateSelect(key)}
              >
                <span className="text-sm font-medium">{template.title}</span>
                <span className="text-xs text-muted-foreground line-clamp-2">
                  {template.description}
                </span>
                <Badge variant="outline" className="text-xs mt-1">
                  {template.duration} min
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Meeting Details */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Meeting Title *</label>
            <Input
              placeholder="Weekly Research Sync"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Priority Level</label>
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority - Critical Discussion</option>
              <option value="urgent">Urgent - Breakthrough Results</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium">Date *</label>
            <Input
              type="date"
              value={meetingDate}
              onChange={(e) => setMeetingDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Time *</label>
            <Input
              type="time"
              value={meetingTime}
              onChange={(e) => setMeetingTime(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Duration</label>
            <select 
              value={duration} 
              onChange={(e) => setDuration(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="30">30 minutes - Quick Sync</option>
              <option value="60">1 hour - Standard Meeting</option>
              <option value="90">1.5 hours - Deep Dive</option>
              <option value="120">2 hours - Strategy Session</option>
              <option value="180">3 hours - Workshop/Demo</option>
            </select>
          </div>
        </div>

        {/* Recurring Options */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Recurrence</label>
            <select 
              value={recurring} 
              onChange={(e) => setRecurring(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="none">One-time meeting</option>
              <option value="weekly">Weekly (same day/time)</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Meeting Type</label>
            <select 
              value={meetingType} 
              onChange={(e) => setMeetingType(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="general">General Discussion</option>
              <option value="research">Research Review</option>
              <option value="demo">Platform Demo</option>
              <option value="clinical">Clinical Planning</option>
              <option value="breakthrough">Breakthrough Discussion</option>
              <option value="stakeholder">Stakeholder Update</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <Textarea
            placeholder="Discuss quantum circuit optimization results and their impact on molecular discovery pipeline..."
            value={meetingDescription}
            onChange={(e) => setMeetingDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Meeting Agenda</label>
          <Textarea
            placeholder={selectedTemplate ? "Agenda populated from template - modify as needed" : 
`Review quantum algorithm performance metrics
Discuss molecular compound screening results
Analyze protein-drug interaction findings
Plan next phase experiments
Address technical challenges and roadblocks`}
            value={agenda}
            onChange={(e) => setAgenda(e.target.value)}
            rows={5}
          />
          <p className="text-xs text-muted-foreground">
            One agenda item per line. Clear agendas lead to more productive meetings.
          </p>
        </div>

        {/* Meeting Features */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <h4 className="text-sm font-medium">Meeting Features</h4>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="auto-record"
                defaultChecked={meetingType === 'breakthrough' || meetingType === 'demo'}
                className="rounded"
              />
              <label htmlFor="auto-record" className="text-sm">
                Auto-record meeting (recommended for breakthrough discussions)
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="shared-screen"
                defaultChecked={meetingType === 'demo' || meetingType === 'research'}
                className="rounded"
              />
              <label htmlFor="shared-screen" className="text-sm">
                Enable screen sharing for data presentations
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="breakout-rooms"
                className="rounded"
              />
              <label htmlFor="breakout-rooms" className="text-sm">
                Create breakout rooms for team discussions
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="transcript"
                defaultChecked={priority === 'high' || priority === 'urgent'}
                className="rounded"
              />
              <label htmlFor="transcript" className="text-sm">
                Generate AI transcript and action items
              </label>
            </div>
          </div>
        </div>

        {/* Pre-meeting Preparation */}
        {(selectedTemplate || meetingType !== 'general') && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <h4 className="text-sm font-medium text-blue-900 flex items-center space-x-1">
              <span>📋</span>
              <span>Pre-meeting Preparation</span>
            </h4>
            <div className="text-xs text-blue-800 space-y-1">
              <p>• Review latest molecular simulation results and performance metrics</p>
              <p>• Prepare any relevant data visualizations or molecular structures</p>
              <p>• Update project status and key findings since last meeting</p>
              {meetingType === 'breakthrough' && (
                <p>• Compile supporting data and prepare for peer review discussion</p>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            {priority === 'high' || priority === 'urgent' ? (
              <Badge variant="destructive" className="text-xs">
                {priority === 'urgent' ? '🚨 Urgent' : '⚠️ High Priority'}
              </Badge>
            ) : null}
            {recurring !== 'none' && (
              <Badge variant="outline" className="text-xs">
                🔄 Recurring {recurring}
              </Badge>
            )}
          </div>
          
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => {
              // Save as custom template logic
              toast.success('Meeting template saved for future use')
            }}>
              <FileText className="w-4 h-4 mr-2" />
              Save Template
            </Button>
            <Button onClick={handleSchedule} className={
              priority === 'high' || priority === 'urgent' 
                ? 'bg-red-600 hover:bg-red-700' 
                : ''
            }>
              <Calendar className="w-4 h-4 mr-2" />
              {priority === 'urgent' ? 'Schedule Urgent Meeting' : 'Schedule Meeting'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}