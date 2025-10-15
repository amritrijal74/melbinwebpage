import { useState } from "react";
import { Home, Users, Calendar, User, LogOut, Bell, Clock, Megaphone, UserPlus, Award, ChevronDown, Shield } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

interface UserType {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
}

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  currentUser?: UserType | null;
  onLogout?: () => void;
  onViewClubDetails?: (clubId: string) => void;
}

export function Navigation({ currentPage, onNavigate, currentUser, onLogout, onViewClubDetails }: NavigationProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isClubsDropdownOpen, setIsClubsDropdownOpen] = useState(false);
  
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "events", label: "Events", icon: Calendar },
  ];

  // Available clubs list
  const clubs = [
    { id: "1", name: "Coding Club", category: "Technology" },
    { id: "2", name: "Photography Club", category: "Arts" },
    { id: "3", name: "Debate Society", category: "Academic" },
    { id: "4", name: "Environmental Club", category: "Social" },
    { id: "5", name: "Drama Club", category: "Arts" },
    { id: "6", name: "International Club", category: "Cultural" },
    { id: "7", name: "Music Club", category: "Arts" },
    { id: "8", name: "Robotics Club", category: "Technology" },
    { id: "9", name: "Basketball Club", category: "Sports" },
  ];

  // Check if current user is admin
  const isAdmin = currentUser?.email.toLowerCase().includes('admin') || false;

  // Mock notifications data
  const notifications = [
    {
      id: "1",
      type: "event",
      icon: Calendar,
      title: "New event: Cultural Fest 2025",
      description: "International Club posted a new event",
      timestamp: "2h ago",
      isNew: true,
    },
    {
      id: "2",
      type: "club",
      icon: Megaphone,
      title: "Club announcement from Coding Club",
      description: "Meeting rescheduled to Friday at 3 PM",
      timestamp: "4h ago",
      isNew: true,
    },
    {
      id: "3",
      type: "event",
      icon: Calendar,
      title: "RSVP reminder: AI Workshop",
      description: "Event starts tomorrow at 2:00 PM",
      timestamp: "6h ago",
      isNew: true,
    },
    {
      id: "4",
      type: "club",
      icon: UserPlus,
      title: "New member joined Photography Club",
      description: "Sarah Chen joined your club",
      timestamp: "1d ago",
      isNew: false,
    },
    {
      id: "5",
      type: "system",
      icon: Award,
      title: "Achievement unlocked!",
      description: "You've attended 5 events this month",
      timestamp: "2d ago",
      isNew: false,
    },
  ];

  const unreadCount = notifications.filter(n => n.isNew).length;

  return (
    <nav className="bg-primary shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            {/* Circular Logo Placeholder */}
            <div className="size-16 rounded-full bg-white flex items-center justify-center">
              <span className="text-primary text-xl font-semibold">LH</span>
            </div>
            <span className="text-2xl font-semibold text-white">LaGuardiaHub</span>
          </div>
          <div className="flex items-center gap-3">
            {/* Notifications Dropdown */}
            <Popover open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost"
                          size="icon"
                          className="relative hover:bg-white/20 text-white"
                        >
                          <Bell className="size-5" />
                          {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 size-5 bg-white text-primary rounded-full flex items-center justify-center text-xs font-semibold">
                              {unreadCount}
                            </span>
                          )}
                        </Button>
                      </PopoverTrigger>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>You have {unreadCount} new update{unreadCount !== 1 ? 's' : ''}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
                <PopoverContent className="w-96 p-0" align="end">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h3>Notifications</h3>
                    {unreadCount > 0 && (
                      <Badge variant="secondary">{unreadCount} new</Badge>
                    )}
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => {
                    const Icon = notification.icon;
                    return (
                      <div
                        key={notification.id}
                        className={`p-4 border-b border-border hover:bg-accent/50 transition-colors cursor-pointer ${
                          notification.isNew ? 'bg-primary/5' : ''
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`size-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            notification.type === 'event' ? 'bg-primary/10' :
                            notification.type === 'club' ? 'bg-blue-500/10' :
                            'bg-green-500/10'
                          }`}>
                            <Icon className={`size-4 ${
                              notification.type === 'event' ? 'text-primary' :
                              notification.type === 'club' ? 'text-blue-500' :
                              'text-green-500'
                            }`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="line-clamp-1">{notification.title}</h4>
                              {notification.isNew && (
                                <div className="size-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                              )}
                            </div>
                            <p className="text-muted-foreground line-clamp-2 mb-1">
                              {notification.description}
                            </p>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="size-3" />
                              <span>{notification.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="p-3 border-t border-border">
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      setIsNotificationsOpen(false);
                      onNavigate("notifications");
                    }}
                  >
                    View All Notifications
                  </Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* Navigation Items */}
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors text-sm ${
                      currentPage === item.id
                        ? "bg-white text-primary"
                        : "text-white hover:bg-white/20"
                    }`}
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Clubs Dropdown */}
              <Popover open={isClubsDropdownOpen} onOpenChange={setIsClubsDropdownOpen}>
                <PopoverTrigger asChild>
                  <button
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors text-sm ${
                      currentPage === 'clubs' || currentPage === 'club-details'
                        ? "bg-white text-primary"
                        : "text-white hover:bg-white/20"
                    }`}
                    onMouseEnter={() => setIsClubsDropdownOpen(true)}
                    onMouseLeave={() => setIsClubsDropdownOpen(false)}
                  >
                    <Users className="size-4" />
                    <span>Clubs</span>
                    <ChevronDown className={`size-3 transition-transform ${isClubsDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-72 p-0" 
                  align="start"
                  onMouseEnter={() => setIsClubsDropdownOpen(true)}
                  onMouseLeave={() => setIsClubsDropdownOpen(false)}
                >
                  <div className="p-3 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h4>Browse Clubs</h4>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {clubs.map((club) => (
                      <button
                        key={club.id}
                        onClick={() => {
                          setIsClubsDropdownOpen(false);
                          onViewClubDetails?.(club.id);
                        }}
                        className="w-full flex items-start gap-3 px-4 py-3 hover:bg-accent transition-colors text-left"
                      >
                        <div className="size-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                          <Users className="size-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="line-clamp-1 mb-1">{club.name}</p>
                          <p className="text-muted-foreground">{club.category}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <Separator />
                  <div className="p-3">
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => {
                        setIsClubsDropdownOpen(false);
                        onNavigate("clubs");
                      }}
                    >
                      View All Clubs
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
              
              {/* Profile Dropdown */}
              <Popover open={isProfileDropdownOpen} onOpenChange={setIsProfileDropdownOpen}>
                <PopoverTrigger asChild>
                  <button
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors text-sm ${
                      currentPage === 'profile' || currentPage === 'admin'
                        ? "bg-white text-primary"
                        : "text-white hover:bg-white/20"
                    }`}
                  >
                    <div className="size-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 ring-2 ring-white/50">
                      <span className="text-primary text-xs">
                        {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
                      </span>
                    </div>
                    <span>Profile</span>
                    <ChevronDown className={`size-3 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-64 p-0" align="end">
                  <div className="p-3 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-foreground">
                          {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="line-clamp-1">
                          {currentUser?.firstName} {currentUser?.lastName}
                        </p>
                        <p className="text-muted-foreground line-clamp-1">
                          {currentUser?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        onNavigate('profile');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                    >
                      <User className="size-4" />
                      <span>View Profile</span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          onNavigate('admin');
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 hover:bg-accent transition-colors"
                      >
                        <Shield className="size-4" />
                        <span>Admin Panel</span>
                      </button>
                    )}
                  </div>
                  <Separator />
                  <div className="py-2">
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        onLogout?.();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-destructive/10 text-destructive transition-colors"
                    >
                      <LogOut className="size-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
