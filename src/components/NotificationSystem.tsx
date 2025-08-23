import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  Bell, 
  X, 
  Clock, 
  MessageCircle, 
  FileText, 
  Users, 
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar
} from '@phosphor-icons/react'

interface Notification {
  id: string
  type: 'message' | 'project' | 'system' | 'collaboration' | 'deadline'
  title: string
  description: string
  timestamp: string
  read: boolean
  priority: 'low' | 'medium' | 'high'
  actor?: {
    name: string
    avatar: string
  }
  actionUrl?: string
}

interface ActivityItem {
  id: string
  type: 'discussion' | 'file_shared' | 'project_update' | 'team_join' | 'analysis_complete'
  actor: {
    name: string
    avatar: string
  }
  action: string
  target: string
  timestamp: string
  projectId?: string
}

// Sample notifications
const sampleNotifications: Notification[] = [
  {
    id: '1',
    type: 'project',
    title: 'Project Milestone Reached',
    description: 'Quantum-Enhanced Kinase Inhibitors reached 75% completion',
    timestamp: '10 minutes ago',
    read: false,
    priority: 'high',
    actor: { name: 'Dr. Sarah Chen', avatar: 'SC' }
  },
  {
    id: '2',
    type: 'message',
    title: 'New Discussion Reply',
    description: 'Dr. Michael Rodriguez replied to "Quantum Algorithm Updates"',
    timestamp: '2 hours ago',
    read: false,
    priority: 'medium',
    actor: { name: 'Dr. Michael Rodriguez', avatar: 'MR' }
  },
  {
    id: '3',
    type: 'collaboration',
    title: 'Document Shared',
    description: 'ADMET Prediction Analysis shared with your team',
    timestamp: '4 hours ago',
    read: true,
    priority: 'low',
    actor: { name: 'Dr. Emily Watson', avatar: 'EW' }
  },
  {
    id: '4',
    type: 'system',
    title: 'Quantum Circuit Optimization',
    description: 'New optimization reduced circuit depth by 15%',
    timestamp: '6 hours ago',
    read: true,
    priority: 'medium'
  },
  {
    id: '5',
    type: 'deadline',
    title: 'Upcoming Deadline',
    description: 'Antimicrobial Peptide Platform due in 2 weeks',
    timestamp: '1 day ago',
    read: false,
    priority: 'high'
  }
]

// Sample activity feed
const sampleActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'discussion',
    actor: { name: 'Dr. Sarah Chen', avatar: 'SC' },
    action: 'started a discussion',
    target: 'Quantum Algorithm Updates',
    timestamp: '2 hours ago',
    projectId: '1'
  },
  {
    id: '2',
    type: 'file_shared',
    actor: { name: 'Dr. Emily Watson', avatar: 'EW' },
    action: 'shared',
    target: 'Kinase Inhibitor Screening Results',
    timestamp: '3 hours ago',
    projectId: '1'
  },
  {
    id: '3',
    type: 'project_update',
    actor: { name: 'Dr. Michael Rodriguez', avatar: 'MR' },
    action: 'updated progress on',
    target: 'Quantum-Enhanced Kinase Inhibitors',
    timestamp: '4 hours ago',
    projectId: '1'
  },
  {
    id: '4',
    type: 'team_join',
    actor: { name: 'Dr. Lisa Thompson', avatar: 'LT' },
    action: 'joined project',
    target: 'Neurotropic Drug Discovery',
    timestamp: '6 hours ago',
    projectId: '2'
  },
  {
    id: '5',
    type: 'analysis_complete',
    actor: { name: 'System', avatar: 'AI' },
    action: 'completed',
    target: 'Molecular dynamics simulation for QX-117',
    timestamp: '8 hours ago',
    projectId: '1'
  }
]

export function NotificationCenter() {
  const [notifications, setNotifications] = useKV('notifications', sampleNotifications)
  const [activities, setActivities] = useKV('activities', sampleActivities)
  const [showNotifications, setShowNotifications] = useState(false)
  
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const removeNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'message': return <MessageCircle className="w-4 h-4" />
      case 'project': return <GitBranch className="w-4 h-4" />
      case 'collaboration': return <Users className="w-4 h-4" />
      case 'system': return <Info className="w-4 h-4" />
      case 'deadline': return <Calendar className="w-4 h-4" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'discussion': return <MessageCircle className="w-4 h-4" />
      case 'file_shared': return <FileText className="w-4 h-4" />
      case 'project_update': return <GitBranch className="w-4 h-4" />
      case 'team_join': return <Users className="w-4 h-4" />
      case 'analysis_complete': return <CheckCircle2 className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <div className="relative">
      {/* Notification Bell Button */}
      <Button 
        variant="ghost" 
        size="sm" 
        className="relative"
        onClick={() => setShowNotifications(!showNotifications)}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
          >
            {unreadCount}
          </Badge>
        )}
      </Button>

      {/* Notification Panel */}
      {showNotifications && (
        <Card className="absolute right-0 top-full mt-2 w-96 z-50 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Notifications</CardTitle>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    Mark all read
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowNotifications(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <ScrollArea className="h-80">
              <div className="space-y-1 p-4">
                {notifications.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    No notifications
                  </div>
                ) : (
                  notifications.map(notification => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                        !notification.read 
                          ? 'bg-primary/5 border-primary/20' 
                          : 'bg-muted/30 border-border'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-1 rounded ${getPriorityColor(notification.priority)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <h4 className="text-sm font-medium truncate">
                              {notification.title}
                            </h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 shrink-0"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeNotification(notification.id)
                              }}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {notification.description}
                          </p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-muted-foreground">
                              {notification.timestamp}
                            </span>
                            
                            {notification.actor && (
                              <div className="flex items-center space-x-1">
                                <Avatar className="w-4 h-4">
                                  <AvatarFallback className="text-xs">
                                    {notification.actor.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs text-muted-foreground truncate">
                                  {notification.actor.name}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export function ActivityFeed() {
  const [activities] = useKV('activities', sampleActivities)

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'discussion': return <MessageCircle className="w-4 h-4" />
      case 'file_shared': return <FileText className="w-4 h-4" />
      case 'project_update': return <GitBranch className="w-4 h-4" />
      case 'team_join': return <Users className="w-4 h-4" />
      case 'analysis_complete': return <CheckCircle2 className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="w-5 h-5" />
          <span>Recent Activity</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {activities.map((activity, index) => (
              <div key={activity.id}>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs">
                        {activity.actor.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      {getActivityIcon(activity.type)}
                      <p className="text-sm">
                        <span className="font-medium">{activity.actor.name}</span>
                        <span className="text-muted-foreground"> {activity.action} </span>
                        <span className="font-medium">{activity.target}</span>
                      </p>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.timestamp}
                    </p>
                  </div>
                </div>
                
                {index < activities.length - 1 && (
                  <Separator className="mt-3" />
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}