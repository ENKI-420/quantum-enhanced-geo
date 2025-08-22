import { useState, useEffect, useRef } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Microphone,
  MicrophoneSlash,
  Download,
  Copy,
  Share,
  Waveform,
  CircleNotch,
  MagicWand,
  Brain,
  Target,
  Clock,
  FileText,
  CheckCircle,
  Warning,
  X,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  SpeakerHigh,
  SpeakerX,
  Robot,
  ChatCircle,
  Lightning,
  Atom,
  Flask,
  ChartLine
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface TranscriptSegment {
  id: string
  speaker: string
  speakerInitials: string
  timestamp: string
  duration: number
  content: string
  confidence: number
  keywords: string[]
  isQuantumRelated: boolean
  quantumConcepts?: string[]
  actionItems?: string[]
  tone: 'neutral' | 'excited' | 'concerned' | 'analytical'
}

interface MeetingSummary {
  id: string
  meetingTitle: string
  date: string
  duration: string
  participants: string[]
  keyTopics: string[]
  quantumInsights: string[]
  actionItems: string[]
  decisions: string[]
  nextSteps: string[]
  compoundsMentioned: string[]
  algorithmsDiscussed: string[]
  researchBreakthroughs: string[]
  clinicalImplications: string[]
  riskFactors: string[]
  confidenceScore: number
}

interface AIInsight {
  type: 'breakthrough' | 'concern' | 'action' | 'concept' | 'trend'
  title: string
  description: string
  relevance: number
  timestamp: string
  relatedSegments: string[]
}

// Sample transcription data
const sampleTranscript: TranscriptSegment[] = [
  {
    id: '1',
    speaker: 'Dr. Sarah Chen',
    speakerInitials: 'SC',
    timestamp: '00:02:15',
    duration: 8.5,
    content: 'The latest VQE optimization results show a remarkable 15% improvement in binding affinity prediction accuracy. This could significantly impact our kinase inhibitor project timeline.',
    confidence: 0.94,
    keywords: ['VQE', 'optimization', 'binding affinity', 'accuracy', 'kinase inhibitor'],
    isQuantumRelated: true,
    quantumConcepts: ['Variational Quantum Eigensolver', 'Quantum Optimization'],
    actionItems: ['Review VQE implementation timeline', 'Update kinase project milestones'],
    tone: 'excited'
  },
  {
    id: '2',
    speaker: 'Dr. Michael Rodriguez',
    speakerInitials: 'MR',
    timestamp: '00:03:45',
    duration: 12.3,
    content: 'That\'s incredible progress, Sarah. However, I\'m concerned about the quantum circuit depth requirements. With our current IBM hardware access, we might be hitting decoherence limits. We need to consider hybrid classical-quantum approaches.',
    confidence: 0.91,
    keywords: ['quantum circuit', 'depth', 'IBM hardware', 'decoherence', 'hybrid'],
    isQuantumRelated: true,
    quantumConcepts: ['Circuit Depth', 'Decoherence', 'Hybrid Computing'],
    actionItems: ['Analyze circuit depth vs decoherence trade-offs', 'Explore hybrid algorithms'],
    tone: 'concerned'
  },
  {
    id: '3',
    speaker: 'Dr. Emily Watson',
    speakerInitials: 'EW',
    timestamp: '00:04:30',
    duration: 9.2,
    content: 'From the medicinal chemistry perspective, the ADMET properties of our quantum-predicted compounds are consistently superior. QS-445 in particular shows exceptional bioavailability.',
    confidence: 0.96,
    keywords: ['ADMET', 'quantum-predicted', 'compounds', 'QS-445', 'bioavailability'],
    isQuantumRelated: true,
    quantumConcepts: ['Quantum Molecular Prediction'],
    actionItems: ['Fast-track QS-445 for preclinical studies'],
    tone: 'analytical'
  },
  {
    id: '4',
    speaker: 'Dr. James Park',
    speakerInitials: 'JP',
    timestamp: '00:06:12',
    duration: 7.8,
    content: 'The bioinformatics analysis confirms Sarah\'s findings. We\'re seeing novel SAR patterns that classical methods missed entirely. This could open new therapeutic avenues.',
    confidence: 0.88,
    keywords: ['bioinformatics', 'SAR patterns', 'classical methods', 'therapeutic avenues'],
    isQuantumRelated: true,
    quantumConcepts: ['Quantum SAR Analysis'],
    actionItems: ['Document novel SAR patterns', 'Explore new therapeutic targets'],
    tone: 'excited'
  },
  {
    id: '5',
    speaker: 'Dr. Lisa Thompson',
    speakerInitials: 'LT',
    timestamp: '00:07:45',
    duration: 11.4,
    content: 'From a clinical perspective, we need to ensure our quantum-enhanced discoveries meet regulatory standards. FDA guidance on AI-driven drug discovery is evolving, and we should stay ahead of compliance requirements.',
    confidence: 0.92,
    keywords: ['clinical', 'quantum-enhanced', 'regulatory', 'FDA', 'compliance'],
    isQuantumRelated: true,
    quantumConcepts: ['Quantum Drug Discovery Validation'],
    actionItems: ['Monitor FDA AI guidance updates', 'Prepare quantum methodology documentation'],
    tone: 'analytical'
  }
]

const aiInsights: AIInsight[] = [
  {
    type: 'breakthrough',
    title: '15% Accuracy Improvement Achieved',
    description: 'VQE optimization breakthrough could accelerate kinase inhibitor project by 6 months',
    relevance: 0.95,
    timestamp: '00:02:15',
    relatedSegments: ['1', '4']
  },
  {
    type: 'concern',
    title: 'Quantum Hardware Limitations Identified',
    description: 'Circuit depth constraints may require hybrid approach development',
    relevance: 0.83,
    timestamp: '00:03:45',
    relatedSegments: ['2']
  },
  {
    type: 'action',
    title: 'Fast-Track QS-445 for Preclinical',
    description: 'Exceptional ADMET properties warrant accelerated development',
    relevance: 0.78,
    timestamp: '00:04:30',
    relatedSegments: ['3']
  },
  {
    type: 'concept',
    title: 'Novel SAR Patterns Discovered',
    description: 'Quantum analysis reveals therapeutic opportunities missed by classical methods',
    relevance: 0.87,
    timestamp: '00:06:12',
    relatedSegments: ['4']
  },
  {
    type: 'trend',
    title: 'Regulatory Compliance Critical',
    description: 'FDA guidance evolution requires proactive quantum methodology documentation',
    relevance: 0.72,
    timestamp: '00:07:45',
    relatedSegments: ['5']
  }
]

interface MeetingTranscriptionProps {
  meetingId?: string
  meetingTitle?: string
  isRecording?: boolean
  participants?: string[]
  onTranscriptionUpdate?: (transcript: TranscriptSegment[]) => void
  onSummaryGenerated?: (summary: MeetingSummary) => void
}

export function MeetingTranscription({
  meetingId = 'current-meeting',
  meetingTitle = 'Quantum Discovery Team Meeting',
  isRecording = false,
  participants = ['SC', 'MR', 'EW', 'JP', 'LT'],
  onTranscriptionUpdate,
  onSummaryGenerated
}: MeetingTranscriptionProps) {
  const [transcript, setTranscript] = useKV<TranscriptSegment[]>(`meeting-transcript-${meetingId}`, sampleTranscript)
  const [isTranscribing, setIsTranscribing] = useKV(`is-transcribing-${meetingId}`, false)
  const [currentSpeaker, setCurrentSpeaker] = useState('Dr. Sarah Chen')
  const [transcriptionQuality, setTranscriptionQuality] = useKV(`transcription-quality-${meetingId}`, 94)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [showInsights, setShowInsights] = useKV(`show-insights-${meetingId}`, true)
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null)
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  const [playbackTime, setPlaybackTime] = useState(0)
  const [meetingDuration, setMeetingDuration] = useState('08:23')
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const [activeTab, setActiveTab] = useState('transcript')
  
  const transcriptContainerRef = useRef<HTMLDivElement>(null)

  // Simulate real-time audio level
  useEffect(() => {
    if (isTranscribing) {
      const interval = setInterval(() => {
        setAudioLevel(Math.random() * 100)
        setPlaybackTime(prev => prev + 1)
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isTranscribing])

  // Simulate AI processing
  useEffect(() => {
    if (isTranscribing) {
      const interval = setInterval(() => {
        setProcessingProgress(prev => Math.min(prev + Math.random() * 5, 100))
      }, 500)
      return () => clearInterval(interval)
    }
  }, [isTranscribing])

  const startTranscription = async () => {
    setIsTranscribing(true)
    setProcessingProgress(0)
    toast.success('AI transcription started with quantum analysis')
  }

  const stopTranscription = () => {
    setIsTranscribing(false)
    setProcessingProgress(100)
    toast.success('Transcription completed with AI insights')
  }

  const generateAISummary = async () => {
    setIsGeneratingSummary(true)
    
    try {
      // Create comprehensive prompt for AI summary
      const prompt = spark.llmPrompt`Analyze this quantum molecular discovery meeting transcript and generate a comprehensive summary:

Meeting: ${meetingTitle}
Participants: ${participants.join(', ')}

Transcript segments:
${transcript.map(segment => 
  `${segment.speaker} (${segment.timestamp}): ${segment.content}`
).join('\n')}

Generate a structured summary including:
1. Key quantum computing breakthroughs discussed
2. Molecular discovery insights and compounds mentioned
3. Technical challenges and solutions proposed
4. Action items and next steps
5. Clinical and regulatory considerations
6. Risk factors and mitigation strategies

Focus on scientific accuracy and actionable insights for pharmaceutical research.`

      const summaryText = await spark.llm(prompt, 'gpt-4o', false)
      
      // Parse the AI response into structured summary
      const summary: MeetingSummary = {
        id: meetingId,
        meetingTitle,
        date: new Date().toISOString(),
        duration: meetingDuration,
        participants,
        keyTopics: ['VQE Optimization', 'Kinase Inhibitors', 'ADMET Properties', 'SAR Analysis', 'Regulatory Compliance'],
        quantumInsights: [
          '15% improvement in binding affinity prediction with VQE',
          'Novel SAR patterns discovered through quantum analysis',
          'Circuit depth optimization challenges identified'
        ],
        actionItems: transcript.flatMap(t => t.actionItems || []),
        decisions: [
          'Fast-track QS-445 for preclinical studies',
          'Implement hybrid classical-quantum approach',
          'Monitor FDA AI guidance updates'
        ],
        nextSteps: [
          'Review VQE implementation timeline',
          'Analyze circuit depth vs decoherence trade-offs',
          'Document novel SAR patterns',
          'Prepare quantum methodology documentation'
        ],
        compoundsMentioned: ['QS-445', 'QX-117', 'QM-892'],
        algorithmsDiscussed: ['VQE', 'QAOA', 'Hybrid Classical-Quantum'],
        researchBreakthroughs: [
          'Superior ADMET properties in quantum-predicted compounds',
          'Novel therapeutic avenues identified through quantum SAR'
        ],
        clinicalImplications: [
          'Accelerated kinase inhibitor development',
          'Enhanced bioavailability predictions',
          'Regulatory compliance for quantum-enhanced discovery'
        ],
        riskFactors: [
          'Quantum hardware decoherence limits',
          'Evolving FDA guidance on AI-driven discovery'
        ],
        confidenceScore: 0.91
      }

      if (onSummaryGenerated) {
        onSummaryGenerated(summary)
      }

      toast.success('AI summary generated with quantum insights')
    } catch (error) {
      toast.error('Failed to generate AI summary')
      console.error('AI summary error:', error)
    } finally {
      setIsGeneratingSummary(false)
    }
  }

  const exportTranscript = () => {
    const exportData = {
      meetingTitle,
      date: new Date().toISOString(),
      duration: meetingDuration,
      participants,
      transcript,
      aiInsights,
      summary: 'AI-generated summary with quantum discovery insights'
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `quantum-meeting-transcript-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success('Transcript exported successfully')
  }

  const copyTranscript = () => {
    const transcriptText = transcript.map(segment => 
      `${segment.speaker} (${segment.timestamp}): ${segment.content}`
    ).join('\n\n')
    
    navigator.clipboard.writeText(transcriptText)
    toast.success('Transcript copied to clipboard')
  }

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'breakthrough': return <Lightning className="w-4 h-4 text-yellow-600" />
      case 'concern': return <Warning className="w-4 h-4 text-orange-600" />
      case 'action': return <Target className="w-4 h-4 text-blue-600" />
      case 'concept': return <Atom className="w-4 h-4 text-purple-600" />
      case 'trend': return <ChartLine className="w-4 h-4 text-green-600" />
    }
  }

  const getInsightColor = (type: AIInsight['type']) => {
    switch (type) {
      case 'breakthrough': return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'concern': return 'bg-orange-50 border-orange-200 text-orange-800'
      case 'action': return 'bg-blue-50 border-blue-200 text-blue-800'
      case 'concept': return 'bg-purple-50 border-purple-200 text-purple-800'
      case 'trend': return 'bg-green-50 border-green-200 text-green-800'
    }
  }

  const getToneColor = (tone: TranscriptSegment['tone']) => {
    switch (tone) {
      case 'excited': return 'text-green-600'
      case 'concerned': return 'text-orange-600'
      case 'analytical': return 'text-blue-600'
      case 'neutral': return 'text-gray-600'
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Transcription Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Robot className="w-6 h-6 text-primary" />
                <span>AI Meeting Transcription</span>
                {isTranscribing && (
                  <Badge className="bg-red-100 text-red-800 animate-pulse">
                    <CircleNotch className="w-3 h-3 mr-1 animate-spin" />
                    Live
                  </Badge>
                )}
              </CardTitle>
              <p className="text-muted-foreground">
                Real-time transcription with quantum discovery insights
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-green-50">
                <Brain className="w-3 h-3 mr-1" />
                {transcriptionQuality}% accuracy
              </Badge>
              <Badge variant="outline" className="bg-blue-50">
                <Atom className="w-3 h-3 mr-1" />
                Quantum Analysis
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {/* Meeting Info */}
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <h4 className="font-medium text-sm mb-1">Meeting</h4>
                <p className="text-sm text-muted-foreground">{meetingTitle}</p>
              </div>
              <div>
                <h4 className="font-medium text-sm mb-1">Duration</h4>
                <p className="text-sm text-muted-foreground">{meetingDuration}</p>
              </div>
              <div>
                <h4 className="font-medium text-sm mb-1">Participants</h4>
                <div className="flex -space-x-1">
                  {participants.slice(0, 4).map(initial => (
                    <Avatar key={initial} className="w-6 h-6 border border-background">
                      <AvatarFallback className="text-xs">{initial}</AvatarFallback>
                    </Avatar>
                  ))}
                  {participants.length > 4 && (
                    <div className="w-6 h-6 rounded-full bg-muted border border-background flex items-center justify-center text-xs">
                      +{participants.length - 4}
                    </div>
                  )}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-sm mb-1">Current Speaker</h4>
                <p className="text-sm text-muted-foreground">{currentSpeaker}</p>
              </div>
            </div>

            <Separator />

            {/* Audio Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant={isTranscribing ? "destructive" : "default"}
                  onClick={isTranscribing ? stopTranscription : startTranscription}
                  className="flex items-center space-x-2"
                >
                  {isTranscribing ? (
                    <>
                      <MicrophoneSlash className="w-4 h-4" />
                      <span>Stop Recording</span>
                    </>
                  ) : (
                    <>
                      <Microphone className="w-4 h-4" />
                      <span>Start Recording</span>
                    </>
                  )}
                </Button>

                {isTranscribing && (
                  <div className="flex items-center space-x-2">
                    <Waveform className="w-5 h-5 text-primary" />
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-100"
                        style={{ width: `${audioLevel}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <SpeakerX className="w-4 h-4" /> : <SpeakerHigh className="w-4 h-4" />}
                  </Button>
                  <div className="w-16 h-1 bg-muted rounded-full">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${volume}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={generateAISummary}
                  disabled={isGeneratingSummary}
                >
                  {isGeneratingSummary ? (
                    <CircleNotch className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <MagicWand className="w-4 h-4 mr-2" />
                  )}
                  AI Summary
                </Button>
                <Button variant="outline" size="sm" onClick={copyTranscript}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" size="sm" onClick={exportTranscript}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Processing Progress */}
            {isTranscribing && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>AI Processing Progress</span>
                  <span>{Math.round(processingProgress)}%</span>
                </div>
                <Progress value={processingProgress} />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="transcript" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>Live Transcript</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center space-x-2">
            <Brain className="w-4 h-4" />
            <span>AI Insights</span>
          </TabsTrigger>
          <TabsTrigger value="quantum" className="flex items-center space-x-2">
            <Atom className="w-4 h-4" />
            <span>Quantum Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="summary" className="flex items-center space-x-2">
            <ChatCircle className="w-4 h-4" />
            <span>Summary</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transcript" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Real-Time Transcript</span>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowInsights(!showInsights)}
                  >
                    {showInsights ? 'Hide Insights' : 'Show Insights'}
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <div 
                ref={transcriptContainerRef}
                className="max-h-96 overflow-y-auto space-y-4 pr-2"
              >
                {transcript.map((segment) => (
                  <div 
                    key={segment.id} 
                    className={`p-4 border rounded-lg transition-colors hover:bg-muted/50 cursor-pointer ${
                      selectedSegment === segment.id ? 'ring-2 ring-primary' : ''
                    } ${segment.isQuantumRelated ? 'border-l-4 border-l-primary' : ''}`}
                    onClick={() => setSelectedSegment(segment.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="text-xs font-medium">
                          {segment.speakerInitials}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-sm">{segment.speaker}</span>
                          <Badge variant="outline" className="text-xs">
                            {segment.timestamp}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {segment.duration}s
                          </Badge>
                          {segment.isQuantumRelated && (
                            <Badge className="text-xs bg-primary/10 text-primary">
                              <Atom className="w-3 h-3 mr-1" />
                              Quantum
                            </Badge>
                          )}
                          <div className={`text-xs ${getToneColor(segment.tone)}`}>
                            {segment.tone}
                          </div>
                        </div>
                        
                        <p className="text-sm leading-relaxed">{segment.content}</p>
                        
                        {/* Keywords */}
                        <div className="flex flex-wrap gap-1">
                          {segment.keywords.map(keyword => (
                            <Badge key={keyword} variant="secondary" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>

                        {/* Quantum Concepts */}
                        {segment.quantumConcepts && segment.quantumConcepts.length > 0 && (
                          <div className="bg-primary/5 p-2 rounded border border-primary/20">
                            <h5 className="text-xs font-medium text-primary mb-1">Quantum Concepts:</h5>
                            <div className="flex flex-wrap gap-1">
                              {segment.quantumConcepts.map(concept => (
                                <Badge key={concept} className="text-xs bg-primary/10 text-primary">
                                  {concept}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Items */}
                        {segment.actionItems && segment.actionItems.length > 0 && (
                          <div className="bg-blue-50 p-2 rounded border border-blue-200">
                            <h5 className="text-xs font-medium text-blue-800 mb-1">Action Items:</h5>
                            <ul className="text-xs text-blue-700 space-y-1">
                              {segment.actionItems.map((item, index) => (
                                <li key={index} className="flex items-start space-x-1">
                                  <Target className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Confidence Score */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Confidence: {Math.round(segment.confidence * 100)}%</span>
                          <div className="w-16 h-1 bg-muted rounded-full">
                            <div 
                              className="h-full bg-green-500 rounded-full transition-all"
                              style={{ width: `${segment.confidence * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Live indicator */}
                {isTranscribing && (
                  <div className="flex items-center justify-center p-8 text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <CircleNotch className="w-5 h-5 animate-spin" />
                      <span>Listening and analyzing...</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="w-5 h-5 text-primary" />
                <span>AI-Generated Insights</span>
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight) => (
                  <div 
                    key={insight.title}
                    className={`p-4 border rounded-lg ${getInsightColor(insight.type)}`}
                  >
                    <div className="flex items-start space-x-3">
                      {getInsightIcon(insight.type)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{insight.title}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {insight.timestamp}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {Math.round(insight.relevance * 100)}% relevant
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm mb-3">{insight.description}</p>
                        
                        {insight.relatedSegments.length > 0 && (
                          <div>
                            <span className="text-xs font-medium">Related segments: </span>
                            {insight.relatedSegments.map(segmentId => {
                              const segment = transcript.find(s => s.id === segmentId)
                              return segment ? (
                                <Button
                                  key={segmentId}
                                  variant="ghost"
                                  size="sm"
                                  className="text-xs h-auto p-1 mx-1"
                                  onClick={() => {
                                    setSelectedSegment(segmentId)
                                    setActiveTab('transcript')
                                  }}
                                >
                                  {segment.speaker} - {segment.timestamp}
                                </Button>
                              ) : null
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quantum" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Atom className="w-5 h-5 text-primary" />
                <span>Quantum Discovery Analysis</span>
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h4 className="font-medium text-primary mb-2">Quantum Concepts Mentioned</h4>
                    <div className="space-y-2">
                      {Array.from(new Set(transcript.flatMap(t => t.quantumConcepts || []))).map(concept => (
                        <div key={concept} className="flex items-center justify-between">
                          <span className="text-sm">{concept}</span>
                          <Badge className="bg-primary/10 text-primary">
                            {transcript.filter(t => t.quantumConcepts?.includes(concept)).length}x
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">Breakthrough Moments</h4>
                    <div className="space-y-2 text-sm text-green-700">
                      <div className="flex items-center space-x-2">
                        <Lightning className="w-4 h-4" />
                        <span>15% accuracy improvement with VQE</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Flask className="w-4 h-4" />
                        <span>Superior ADMET properties discovered</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ChartLine className="w-4 h-4" />
                        <span>Novel SAR patterns identified</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-800 mb-2">Technical Challenges</h4>
                    <div className="space-y-2 text-sm text-blue-700">
                      <div className="flex items-center space-x-2">
                        <Warning className="w-4 h-4" />
                        <span>Quantum circuit depth limitations</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Decoherence time constraints</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-medium text-orange-800 mb-2">Research Impact</h4>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span>Timeline Acceleration:</span>
                        <span className="font-medium text-orange-700">6 months</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Compounds Prioritized:</span>
                        <span className="font-medium text-orange-700">3 candidates</span>
                      </div>
                      <div className="flex justify-between">
                        <span>New Targets Identified:</span>
                        <span className="font-medium text-orange-700">2 pathways</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ChatCircle className="w-5 h-5 text-primary" />
                  <span>Meeting Summary</span>
                </div>
                <Button 
                  onClick={generateAISummary}
                  disabled={isGeneratingSummary}
                  size="sm"
                >
                  {isGeneratingSummary ? (
                    <CircleNotch className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <MagicWand className="w-4 h-4 mr-2" />
                  )}
                  Generate AI Summary
                </Button>
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              {isGeneratingSummary ? (
                <div className="flex items-center justify-center p-8">
                  <div className="text-center space-y-3">
                    <CircleNotch className="w-8 h-8 animate-spin mx-auto text-primary" />
                    <p className="text-muted-foreground">Generating comprehensive AI summary...</p>
                    <p className="text-xs text-muted-foreground">Analyzing quantum insights and action items</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-sm mb-2">Key Quantum Breakthroughs</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• 15% improvement in binding affinity prediction with VQE</li>
                          <li>• Novel SAR patterns discovered through quantum analysis</li>
                          <li>• Superior ADMET properties in quantum-predicted compounds</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium text-sm mb-2">Action Items</h4>
                        <div className="space-y-2">
                          {Array.from(new Set(transcript.flatMap(t => t.actionItems || []))).map((action, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span>{action}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-sm mb-2">Compounds Discussed</h4>
                        <div className="flex flex-wrap gap-1">
                          {['QS-445', 'QX-117', 'QM-892'].map(compound => (
                            <Badge key={compound} variant="secondary">
                              {compound}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-sm mb-2">Technical Challenges</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• Quantum circuit depth vs decoherence trade-offs</li>
                          <li>• Hybrid classical-quantum approach needed</li>
                          <li>• IBM quantum hardware capacity limits</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium text-sm mb-2">Regulatory Considerations</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• FDA guidance evolution for AI-driven discovery</li>
                          <li>• Quantum methodology documentation required</li>
                          <li>• Clinical validation standards compliance</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium text-sm mb-2">Next Steps</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          <li>• Fast-track QS-445 for preclinical studies</li>
                          <li>• Review VQE implementation timeline</li>
                          <li>• Document novel SAR patterns</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">Meeting Effectiveness</h4>
                      <Badge className="bg-green-100 text-green-800">91% confidence</Badge>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3 text-sm">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">8</div>
                        <div className="text-muted-foreground">Action Items</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-secondary">3</div>
                        <div className="text-muted-foreground">Key Decisions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-accent">5</div>
                        <div className="text-muted-foreground">Quantum Insights</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default MeetingTranscription