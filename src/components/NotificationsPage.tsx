import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Calendar, 
  Clock, 
  Megaphone, 
  UserPlus, 
  Award,
  Bell,
  CheckCheck,
  Trash2,
  Filter
} from "lucide-react";

export function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  
  // Mock notifications data
  const allNotifications = [
    {
      id: "1",
      type: "event",
      icon: Calendar,
      title: "New event: Cultural Fest 2025",
      description: "International Club posted a new event for October 20. Experience diverse cultures through music, dance, food, and traditional performances.",
      timestamp: "2h ago",
      time: "2 hours ago",
      isNew: true,
    },
    {
      id: "2",
      type: "club",
      icon: Megaphone,
      title: "Club announcement from Coding Club",
      description: "Important: Weekly meeting rescheduled to Friday at 3 PM in Room 305. We'll be discussing the upcoming hackathon participation.",
      timestamp: "4h ago",
      time: "4 hours ago",
      isNew: true,
    },
    {
      id: "3",
      type: "event",
      icon: Calendar,
      title: "RSVP reminder: AI Workshop tomorrow",
      description: "Don't forget! AI & Coding Bootcamp starts tomorrow at 2:00 PM. Make sure you have your laptop ready for hands-on activities.",
      timestamp: "6h ago",
      time: "6 hours ago",
      isNew: true,
    },
    {
      id: "4",
      type: "club",
      icon: UserPlus,
      title: "New member joined Photography Club",
      description: "Sarah Chen just joined Photography Club. Welcome them to the community!",
      timestamp: "1d ago",
      time: "1 day ago",
      isNew: false,
    },
    {
      id: "5",
      type: "system",
      icon: Award,
      title: "Achievement unlocked: Event Enthusiast",
      description: "Congratulations! You've attended 5 events this month. Keep up the great participation!",
      timestamp: "2d ago",
      time: "2 days ago",
      isNew: false,
    },
    {
      id: "6",
      type: "event",
      icon: Calendar,
      title: "Career Fair next week",
      description: "Tech Industry Meetup is scheduled for October 15 at 10:00 AM in the Main Hall. Over 30 companies will be attending.",
      timestamp: "3d ago",
      time: "3 days ago",
      isNew: false,
    },
    {
      id: "7",
      type: "club",
      icon: Megaphone,
      title: "Environmental Club update",
      description: "Our tree planting initiative reached 500 trees! Thank you to all volunteers who participated.",
      timestamp: "4d ago",
      time: "4 days ago",
      isNew: false,
    },
    {
      id: "8",
      type: "system",
      icon: Bell,
      title: "Profile completion reminder",
      description: "Complete your profile to get personalized club and event recommendations.",
      timestamp: "5d ago",
      time: "5 days ago",
      isNew: false,
    },
    {
      id: "9",
      type: "event",
      icon: Calendar,
      title: "Student Showcase registration open",
      description: "Art Exhibition registration is now open. Submit your artwork by October 15.",
      timestamp: "1w ago",
      time: "1 week ago",
      isNew: false,
    },
    {
      id: "10",
      type: "club",
      icon: UserPlus,
      title: "You joined Debate Society",
      description: "Welcome to Debate Society! Check out upcoming meetings and events in the club page.",
      timestamp: "1w ago",
      time: "1 week ago",
      isNew: false,
    },
  ];

  const filterOptions = [
    { id: "all", label: "All", count: allNotifications.length },
    { id: "events", label: "Events", count: allNotifications.filter(n => n.type === "event").length },
    { id: "clubs", label: "Clubs", count: allNotifications.filter(n => n.type === "club").length },
    { id: "system", label: "System", count: allNotifications.filter(n => n.type === "system").length },
  ];

  const filteredNotifications = activeFilter === "all" 
    ? allNotifications 
    : allNotifications.filter(n => n.type === activeFilter);

  const unreadCount = allNotifications.filter(n => n.isNew).length;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1>Notifications</h1>
            <p className="text-muted-foreground">
              Stay updated with your clubs and events
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <CheckCheck className="size-4" />
              Mark All as Read
            </Button>
            <Button variant="outline" className="gap-2">
              <Trash2 className="size-4" />
              Clear All
            </Button>
          </div>
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center gap-2 mt-4">
            <Badge variant="default" className="gap-1">
              <Bell className="size-3" />
              {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </Badge>
          </div>
        )}
      </div>

      {/* Filters */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="size-4 text-muted-foreground" />
          <h3>Filter by</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.id)}
              className="gap-2"
            >
              {filter.label}
              <Badge variant="secondary" className="ml-1">
                {filter.count}
              </Badge>
            </Button>
          ))}
        </div>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card className="p-12">
            <div className="text-center">
              <Bell className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No notifications</h3>
              <p className="text-muted-foreground">
                You're all caught up! No {activeFilter !== "all" ? activeFilter : ""} notifications at the moment.
              </p>
            </div>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <Card
                key={notification.id}
                className={`p-5 hover:shadow-md transition-all cursor-pointer ${
                  notification.isNew ? 'border-primary/50 bg-primary/5' : ''
                }`}
              >
                <div className="flex gap-4">
                  <div className={`size-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notification.type === 'event' ? 'bg-primary/10' :
                    notification.type === 'club' ? 'bg-blue-500/10' :
                    'bg-green-500/10'
                  }`}>
                    <Icon className={`size-5 ${
                      notification.type === 'event' ? 'text-primary' :
                      notification.type === 'club' ? 'text-blue-500' :
                      'text-green-500'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <h3>{notification.title}</h3>
                        {notification.isNew && (
                          <Badge variant="default" className="text-xs">New</Badge>
                        )}
                      </div>
                      <Button variant="ghost" size="sm" className="flex-shrink-0">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                    <p className="text-muted-foreground mb-3">
                      {notification.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="size-4" />
                        <span>{notification.time}</span>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className="capitalize">
                          {notification.type}
                        </Badge>
                        {notification.isNew && (
                          <Button variant="outline" size="sm">
                            Mark as Read
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Load More */}
      {filteredNotifications.length > 0 && (
        <div className="mt-6 text-center">
          <Button variant="outline">
            Load More Notifications
          </Button>
        </div>
      )}
    </div>
  );
}
