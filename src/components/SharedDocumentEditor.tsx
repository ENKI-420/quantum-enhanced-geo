import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  Save, 
  Users, 
  Edit3, 
  Eye, 
  Lock, 
  Unlock,
  FileText,
  Code,
  BarChart3,
  Share,
  Download,
  History,
  MessageCircle
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface SharedDocument {
  id: string
  name: string
  type: 'protocol' | 'analysis' | 'report' | 'code'
  content: string
  lastModified: string
  owner: string
  collaborators: string[]
  isLocked: boolean
  lockedBy?: string
  version: number
  comments: Comment[]
}

interface Comment {
  id: string
  author: string
  content: string
  timestamp: string
  resolved: boolean
  position?: number
}

interface Collaborator {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  cursor?: number
  lastSeen?: string
}

// Sample documents
const sampleDocuments: SharedDocument[] = [
  {
    id: '1',
    name: 'Quantum Circuit Optimization Protocol',
    type: 'protocol',
    content: `# Quantum Circuit Optimization Protocol

## Overview
This protocol outlines the systematic approach for optimizing quantum circuits used in molecular property prediction.

## Prerequisites
- Access to IBM Quantum Network (127+ qubits)
- Qiskit version 0.45.0 or higher
- Molecular structure data in SDF format

## Step 1: Circuit Initialization
Initialize the variational quantum eigensolver (VQE) circuit with proper qubit allocation...

## Step 2: Parameter Optimization
Use gradient-based optimization methods to minimize the expectation value...

## Results Analysis
Expected improvements: 15-20% reduction in circuit depth while maintaining 99.5% fidelity.`,
    lastModified: '2 hours ago',
    owner: 'Dr. Michael Rodriguez',
    collaborators: ['Dr. Sarah Chen', 'Dr. David Kumar'],
    isLocked: false,
    version: 3,
    comments: [
      {
        id: '1',
        author: 'Dr. Sarah Chen',
        content: 'Should we include error mitigation strategies in Step 2?',
        timestamp: '1 hour ago',
        resolved: false,
        position: 400
      }
    ]
  },
  {
    id: '2',
    name: 'ADMET Analysis Report',
    type: 'report',
    content: `# ADMET Properties Analysis Report

## Executive Summary
Comprehensive analysis of Absorption, Distribution, Metabolism, Excretion, and Toxicity properties for quantum-enhanced drug candidates.

## Methodology
- Quantum molecular dynamics simulations
- Classical ADMET prediction models
- Comparative analysis with known drugs

## Key Findings
1. QX-117: Improved bioavailability by 34%
2. QM-892: Reduced hepatotoxicity risk
3. QS-445: Enhanced blood-brain barrier penetration

## Statistical Analysis
Mean improvement in drug-likeness score: 28.5% (p < 0.001)`,
    lastModified: '4 hours ago',
    owner: 'Dr. Emily Watson',
    collaborators: ['Dr. Sarah Chen', 'Dr. Lisa Thompson'],
    isLocked: true,
    lockedBy: 'Dr. Emily Watson',
    version: 7,
    comments: []
  }
]

const sampleCollaborators: Collaborator[] = [
  { id: '1', name: 'Dr. Sarah Chen', avatar: 'SC', isOnline: true },
  { id: '2', name: 'Dr. Michael Rodriguez', avatar: 'MR', isOnline: true },
  { id: '3', name: 'Dr. Emily Watson', avatar: 'EW', isOnline: false, lastSeen: '30 min ago' },
  { id: '4', name: 'Dr. David Kumar', avatar: 'DK', isOnline: true },
  { id: '5', name: 'Dr. Lisa Thompson', avatar: 'LT', isOnline: false, lastSeen: '1 hour ago' }
]

export function SharedDocumentEditor() {
  const [documents, setDocuments] = useKV('sharedDocuments', sampleDocuments)
  const [activeDocumentId, setActiveDocumentId] = useKV('activeDocumentId', '1')
  const [collaborators] = useKV('collaborators', sampleCollaborators)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')
  const [newComment, setNewComment] = useState('')
  const [showComments, setShowComments] = useState(true)

  const activeDocument = documents.find(doc => doc.id === activeDocumentId)

  useEffect(() => {
    if (activeDocument && !isEditing) {
      setEditedContent(activeDocument.content)
    }
  }, [activeDocument, isEditing])

  const handleStartEditing = () => {
    if (activeDocument?.isLocked && activeDocument.lockedBy !== 'Current User') {
      toast.error(`Document is locked by ${activeDocument.lockedBy}`)
      return
    }
    
    setIsEditing(true)
    // Lock document for editing
    setDocuments(prev => prev.map(doc => 
      doc.id === activeDocumentId 
        ? { ...doc, isLocked: true, lockedBy: 'Current User' }
        : doc
    ))
    toast.success('Document locked for editing')
  }

  const handleSaveDocument = () => {
    setDocuments(prev => prev.map(doc => 
      doc.id === activeDocumentId 
        ? { 
            ...doc, 
            content: editedContent,
            lastModified: 'just now',
            version: doc.version + 1,
            isLocked: false,
            lockedBy: undefined
          }
        : doc
    ))
    setIsEditing(false)
    toast.success('Document saved successfully')
  }

  const handleCancelEdit = () => {
    setEditedContent(activeDocument?.content || '')
    setDocuments(prev => prev.map(doc => 
      doc.id === activeDocumentId 
        ? { ...doc, isLocked: false, lockedBy: undefined }
        : doc
    ))
    setIsEditing(false)
    toast.info('Edit cancelled')
  }

  const handleAddComment = () => {
    if (!newComment.trim() || !activeDocument) return

    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Current User',
      content: newComment,
      timestamp: 'just now',
      resolved: false
    }

    setDocuments(prev => prev.map(doc => 
      doc.id === activeDocumentId 
        ? { ...doc, comments: [...doc.comments, comment] }
        : doc
    ))
    
    setNewComment('')
    toast.success('Comment added')
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'protocol': return <FileText className="w-4 h-4" />
      case 'analysis': return <BarChart3 className="w-4 h-4" />
      case 'report': return <FileText className="w-4 h-4" />
      case 'code': return <Code className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  if (!activeDocument) {
    return <div>No document selected</div>
  }

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {/* Document List Sidebar */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Shared Documents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {documents.map(doc => (
                <div
                  key={doc.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    doc.id === activeDocumentId ? 'bg-primary/10 border-primary' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setActiveDocumentId(doc.id)}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    {getTypeIcon(doc.type)}
                    <span className="font-medium text-sm truncate">{doc.name}</span>
                    {doc.isLocked && (
                      <Lock className="w-3 h-3 text-yellow-600 flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    v{doc.version} • {doc.lastModified}
                  </div>
                  <div className="flex items-center space-x-1 mt-2">
                    {doc.collaborators.slice(0, 3).map(name => {
                      const collaborator = collaborators.find(c => c.name === name)
                      return collaborator ? (
                        <Avatar key={collaborator.id} className="w-4 h-4">
                          <AvatarFallback className="text-xs">{collaborator.avatar}</AvatarFallback>
                        </Avatar>
                      ) : null
                    })}
                    {doc.collaborators.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{doc.collaborators.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Online Collaborators */}
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Collaborators</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {collaborators.map(collaborator => (
                <div key={collaborator.id} className="flex items-center space-x-2">
                  <div className="relative">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs">{collaborator.avatar}</AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
                      collaborator.isOnline ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{collaborator.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {collaborator.isOnline ? 'Online' : collaborator.lastSeen}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Editor */}
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(activeDocument.type)}
                  <CardTitle>{activeDocument.name}</CardTitle>
                </div>
                {activeDocument.isLocked && (
                  <Badge variant="outline" className="text-yellow-600">
                    <Lock className="w-3 h-3 mr-1" />
                    Locked by {activeDocument.lockedBy}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge variant="outline">v{activeDocument.version}</Badge>
                <Button variant="ghost" size="sm">
                  <History className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowComments(!showComments)}
                  className={showComments ? 'bg-muted' : ''}
                >
                  <MessageCircle className="w-4 h-4" />
                  {activeDocument.comments.length > 0 && (
                    <Badge className="ml-1 h-4 px-1 text-xs">
                      {activeDocument.comments.length}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid gap-4 lg:grid-cols-3">
              {/* Document Content */}
              <div className={showComments ? 'lg:col-span-2' : 'lg:col-span-3'}>
                {isEditing ? (
                  <div className="space-y-4">
                    <Textarea
                      value={editedContent}
                      onChange={(e) => setEditedContent(e.target.value)}
                      className="min-h-96 font-mono text-sm"
                      placeholder="Document content..."
                    />
                    <div className="flex items-center space-x-2">
                      <Button onClick={handleSaveDocument} size="sm">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={handleCancelEdit} size="sm">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="min-h-96 p-4 border rounded-lg bg-muted/20">
                      <pre className="whitespace-pre-wrap text-sm font-mono">
                        {activeDocument.content}
                      </pre>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Last modified: {activeDocument.lastModified} by {activeDocument.owner}
                      </span>
                      <Button onClick={handleStartEditing} size="sm">
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit Document
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Comments Sidebar */}
              {showComments && (
                <div className="lg:col-span-1">
                  <div className="border-l pl-4">
                    <h3 className="font-medium mb-4">Comments</h3>
                    
                    {/* Add Comment */}
                    <div className="space-y-2 mb-4">
                      <Textarea
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={2}
                      />
                      <Button 
                        onClick={handleAddComment} 
                        size="sm" 
                        disabled={!newComment.trim()}
                        className="w-full"
                      >
                        Add Comment
                      </Button>
                    </div>

                    <Separator className="mb-4" />

                    {/* Comments List */}
                    <ScrollArea className="h-64">
                      <div className="space-y-3">
                        {activeDocument.comments.length === 0 ? (
                          <p className="text-sm text-muted-foreground">
                            No comments yet
                          </p>
                        ) : (
                          activeDocument.comments.map(comment => (
                            <div key={comment.id} className="p-2 border rounded">
                              <div className="flex items-center space-x-2 mb-1">
                                <Avatar className="w-6 h-6">
                                  <AvatarFallback className="text-xs">
                                    {comment.author.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium">{comment.author}</span>
                                <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                              </div>
                              <p className="text-xs">{comment.content}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}