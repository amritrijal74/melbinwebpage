import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { 
  Calendar, 
  Users, 
  TrendingUp, 
  Bell, 
  Plus,
  Megaphone,
  Star,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Heart,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Target,
  Sparkles,
  Clock,
  MapPin,
  BellPlus,
  CalendarCheck,
  ArrowRight
} from "lucide-react";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
}

interface HomePageProps {
  onViewDetails?: (eventId: string) => void;
  currentUser: User | null;
  onNavigate?: (page: string) => void;
}

export function HomePage({ onViewDetails, currentUser, onNavigate }: HomePageProps) {
  const [currentAchievement, setCurrentAchievement] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const achievements = [
    { club: "Coding Club", achievement: "Won 1st Place at HackNYC 2025", icon: Trophy },
    { club: "Debate Society", achievement: "National Championship Finalists", icon: Award },
    { club: "Environmental Club", achievement: "Planted 500 Trees Initiative", icon: Sparkles },
    { club: "Business Club", achievement: "Raised $10K for Student Fund", icon: Target },
  ];

  // Mock data for user's joined clubs
  const myClubs = [
    {
      id: "1",
      name: "Coding Club",
      description: "Learn programming, build projects, and participate in hackathons with fellow tech enthusiasts.",
      members: 245,
      category: "Technology"
    },
    {
      id: "2",
      name: "Photography Club",
      description: "Capture moments, learn photography techniques, and showcase your creative vision.",
      members: 167,
      category: "Arts"
    },
    {
      id: "3",
      name: "Debate Society",
      description: "Develop critical thinking and public speaking skills through competitive debates.",
      members: 189,
      category: "Academic"
    },
    {
      id: "4",
      name: "Environmental Club",
      description: "Make a difference through sustainability initiatives and environmental awareness.",
      members: 156,
      category: "Social"
    },
    {
      id: "5",
      name: "Business Club",
      description: "Network with professionals, learn entrepreneurship, and develop business acumen.",
      members: 198,
      category: "Academic"
    }
  ];

  // Calendar events data with actual dates
  const calendarEvents = [
    { 
      id: "event-8",
      title: "Club Fair",
      date: new Date(2025, 9, 8), // Oct 8, 2025
      time: "11:00 AM - 2:00 PM",
      location: "Student Plaza",
      club: "Student Union"
    },
    { 
      id: "event-12",
      title: "AI Workshop",
      date: new Date(2025, 9, 12), // Oct 12, 2025
      time: "2:00 PM - 4:00 PM",
      location: "Room 305",
      club: "Coding Club"
    },
    { 
      id: "event-13",
      title: "Poetry Slam Night",
      date: new Date(2025, 9, 13), // Oct 13, 2025
      time: "6:00 PM - 8:00 PM",
      location: "Library Hall",
      club: "Literary Society"
    },
    { 
      id: "event-15",
      title: "Career Fair",
      date: new Date(2025, 9, 15), // Oct 15, 2025
      time: "10:00 AM - 3:00 PM",
      location: "Main Hall",
      club: "Career Services"
    },
    { 
      id: "event-20",
      title: "Cultural Fest",
      date: new Date(2025, 9, 20), // Oct 20, 2025
      time: "3:00 PM - 8:00 PM",
      location: "Main Auditorium",
      club: "International Club"
    },
    { 
      id: "event-25",
      title: "Networking Mixer",
      date: new Date(2025, 9, 25), // Oct 25, 2025
      time: "5:00 PM - 7:30 PM",
      location: "Room E-200",
      club: "Business Club"
    },
  ];

  // Get events for a specific date
  const getEventsForDate = (date: Date | undefined) => {
    if (!date) return [];
    return calendarEvents.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  // Check if a date has events
  const hasEventsOnDate = (date: Date) => {
    return calendarEvents.some(event =>
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  const selectedDateEvents = getEventsForDate(selectedDate);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Welcome Message */}
      <div className="mb-6">
        <h1>{currentUser ? `Welcome back, ${currentUser.firstName}` : "Welcome back, User"}</h1>
        <p className="text-muted-foreground">
          {currentUser ? "Student" : "Please log in to access all features"}
        </p>
      </div>

      {/* Quick Action Bar */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Button className="gap-2">
          <Plus className="size-4" />
          Join New Club
        </Button>
        <Button variant="outline" className="gap-2">
          <Plus className="size-4" />
          Create/RSVP Event
        </Button>
        <Button variant="outline" className="gap-2">
          <Megaphone className="size-4" />
          Post Announcement
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Main Content */}
        <div className="space-y-6">
          {/* Dashboard Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground">Total Clubs</p>
                  <h2>24</h2>
                </div>
              </div>
            </Card>
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Calendar className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground">Upcoming Events</p>
                  <h2>12</h2>
                </div>
              </div>
            </Card>
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground">Active Members</p>
                  <h2>847</h2>
                </div>
              </div>
            </Card>
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <CalendarCheck className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground">Events Attended</p>
                  <h2>8</h2>
                </div>
              </div>
            </Card>
          </div>

          {/* My Clubs Carousel */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3>My Clubs</h3>
              <Button variant="ghost" className="gap-2" onClick={() => onNavigate?.('clubs')}>
                View All
                <ArrowRight className="size-4" />
              </Button>
            </div>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {myClubs.map((club) => (
                  <CarouselItem key={club.id} className="md:basis-1/2 lg:basis-1/3">
                    <Card className="h-full">
                      {/* Club Image/Logo Placeholder */}
                      <div className="h-32 bg-gradient-to-br from-primary/20 via-primary/10 to-muted rounded-t-lg flex items-center justify-center">
                        <div className="size-16 bg-white rounded-full flex items-center justify-center shadow-md">
                          <Users className="size-8 text-primary" />
                        </div>
                      </div>
                      
                      {/* Club Content */}
                      <div className="p-5 space-y-4">
                        <div>
                          <h4 className="mb-1">{club.name}</h4>
                          <Badge variant="secondary" className="mb-3">{club.category}</Badge>
                          <p className="text-muted-foreground line-clamp-2">
                            {club.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="size-4" />
                          <span>{club.members} members</span>
                        </div>

                        <Button 
                          className="w-full" 
                          onClick={() => {
                            onNavigate?.('clubs');
                            // In a real app, this would navigate to the specific club details
                          }}
                        >
                          View Club
                        </Button>
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>

          {/* Featured Events */}
          <div>
            <h3 className="mb-5">Featured Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { 
                  title: "Cultural Fest 2025", 
                  description: "Experience diverse cultures through music, dance, food, and traditional performances from around the world.",
                  date: "Oct 20, 2025", 
                  time: "3:00 PM - 8:00 PM", 
                  location: "Main Auditorium",
                  attendees: 127,
                  organizer: "International Club"
                },
                { 
                  title: "AI & Coding Bootcamp", 
                  description: "Hands-on workshop covering machine learning fundamentals, Python programming, and real-world AI applications.",
                  date: "Oct 15, 2025", 
                  time: "2:00 PM - 6:00 PM", 
                  location: "Online via Zoom",
                  attendees: 89,
                  organizer: "Tech Club"
                },
                { 
                  title: "Career Network Mixer", 
                  description: "Connect with alumni and industry professionals. Perfect opportunity for networking and career guidance.",
                  date: "Oct 25, 2025", 
                  time: "5:00 PM - 7:30 PM", 
                  location: "Room E-200",
                  attendees: 65,
                  organizer: "Business Club"
                },
              ].map((event, i) => (
                <Card key={i} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {/* Event Banner */}
                  <div className="h-40 bg-gradient-to-br from-primary/20 via-primary/10 to-muted" />
                  
                  {/* Event Content */}
                  <div className="p-5 space-y-4">
                    <div>
                      <h4 className="mb-2">{event.title}</h4>
                      <p className="text-muted-foreground line-clamp-2">
                        {event.description}
                      </p>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="size-4 text-primary flex-shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="size-4 text-primary flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="size-4 text-primary flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    {/* Attendees Count */}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="size-4" />
                      <span>{event.attendees} students attending</span>
                    </div>

                    {/* RSVP Section */}
                    <div className="pt-2 space-y-3 border-t border-border">
                      <div className="flex gap-2">
                        <Button className="flex-1">
                          RSVP / Join
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => onViewDetails?.(String(i + 1))}
                        >
                          View Details
                        </Button>
                      </div>
                      <Button variant="ghost" className="w-full gap-2">
                        <BellPlus className="size-4" />
                        Set Reminder
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Popular Clubs and Announcements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="mb-4">Popular Clubs</h3>
              <div className="space-y-3">
                {[
                  { name: "Coding Club", members: 245, category: "Technology" },
                  { name: "Debate Society", members: 189, category: "Academic" },
                  { name: "Photography Club", members: 167, category: "Arts" },
                ].map((club, i) => (
                  <div key={i} className="flex gap-3 p-3 border border-border rounded-lg">
                    <div className="size-12 bg-muted rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4>{club.name}</h4>
                      <p className="text-muted-foreground">{club.members} members</p>
                      <Badge variant="secondary" className="mt-1">{club.category}</Badge>
                    </div>
                    <Button size="sm" variant="outline" className="self-start">Join</Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">Announcements</h3>
              <div className="space-y-3">
                {[
                  { title: "Campus WiFi Maintenance", from: "IT Services", time: "2 hours ago" },
                  { title: "Spring Festival Planning Meeting", from: "Student Union", time: "5 hours ago" },
                  { title: "New Study Lounge Open", from: "Campus Facilities", time: "1 day ago" },
                ].map((announcement, i) => (
                  <div key={i} className="p-3 border border-border rounded-lg">
                    <div className="flex items-start gap-2 mb-1">
                      <Megaphone className="size-4 text-primary mt-0.5 flex-shrink-0" />
                      <h4>{announcement.title}</h4>
                    </div>
                    <p className="text-muted-foreground">{announcement.from}</p>
                    <p className="text-muted-foreground">{announcement.time}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Featured Club of the Month */}
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <div className="flex items-start gap-2 mb-3">
              <Star className="size-5 text-primary" />
              <h3>Featured Club of the Month</h3>
            </div>
            <div className="flex gap-4">
              <div className="size-20 bg-muted rounded-full flex-shrink-0 border-2 border-primary/20" />
              <div className="flex-1">
                <h2 className="mb-2">Environmental Action Club</h2>
                <p className="text-muted-foreground mb-4">
                  Leading sustainability initiatives on campus. Join us in making LaGuardia greener through tree planting, recycling programs, and environmental awareness campaigns.
                </p>
                <div className="flex items-center gap-3">
                  <Button>Learn More</Button>
                  <span className="text-muted-foreground">180 members</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Activity Feed and Student Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: "You joined", target: "Coding Club", time: "10 minutes ago", icon: Users },
                  { action: "AI Club posted", target: "New Workshop Event", time: "1 hour ago", icon: Calendar },
                  { action: "You RSVP'd to", target: "Career Fair", time: "3 hours ago", icon: Bell },
                  { action: "Business Club", target: "Achievement Unlocked", time: "5 hours ago", icon: Award },
                  { action: "New member in", target: "Photography Club", time: "1 day ago", icon: Users },
                ].map((activity, i) => (
                  <div key={i} className="flex gap-3 p-3 border border-border rounded-lg">
                    <div className="size-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <activity.icon className="size-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p>
                        <span className="text-foreground">{activity.action}</span>{" "}
                        <span>{activity.target}</span>
                      </p>
                      <p className="text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Student Achievements</h3>
                <div className="flex gap-1">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => setCurrentAchievement(Math.max(0, currentAchievement - 1))}
                    disabled={currentAchievement === 0}
                  >
                    <ChevronLeft className="size-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => setCurrentAchievement(Math.min(achievements.length - 1, currentAchievement + 1))}
                    disabled={currentAchievement === achievements.length - 1}
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>
              <div className="p-6 border-2 border-primary/20 rounded-lg bg-gradient-to-br from-primary/5 to-transparent">
                <div className="flex items-center justify-center mb-4">
                  <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center">
                    {(() => {
                      const Icon = achievements[currentAchievement].icon;
                      return <Icon className="size-8 text-primary" />;
                    })()}
                  </div>
                </div>
                <h3 className="text-center mb-2">{achievements[currentAchievement].club}</h3>
                <p className="text-center text-muted-foreground mb-4">
                  {achievements[currentAchievement].achievement}
                </p>
                <div className="flex justify-center gap-2">
                  {achievements.map((_, i) => (
                    <div 
                      key={i} 
                      className={`size-2 rounded-full transition-colors ${
                        i === currentAchievement ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>


        </div>

        {/* Right Sidebar - Calendar & Quick Links */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="mb-4">Calendar</h3>
            <CalendarComponent
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border-0"
              modifiers={{
                event: (date) => hasEventsOnDate(date)
              }}
              modifiersStyles={{
                event: {
                  position: 'relative',
                }
              }}
              components={{
                DayContent: ({ date }) => {
                  const hasEvent = hasEventsOnDate(date);
                  return (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <span>{date.getDate()}</span>
                      {hasEvent && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 size-1.5 rounded-full bg-primary" />
                      )}
                    </div>
                  );
                }
              }}
            />
            
            {/* Events for Selected Date */}
            <div className="mt-4">
              {selectedDateEvents.length > 0 ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <div className="size-2 rounded-full bg-primary" />
                    <span>
                      {selectedDateEvents.length} event{selectedDateEvents.length > 1 ? 's' : ''} on {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  {selectedDateEvents.map((event) => (
                    <div 
                      key={event.id} 
                      className="p-3 border border-border rounded-lg bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                      onClick={() => onViewDetails?.(event.id)}
                    >
                      <h4 className="mb-1">{event.title}</h4>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="size-3" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="size-3" />
                          <span>{event.location}</span>
                        </div>
                        <p className="text-muted-foreground">{event.club}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-muted-foreground text-center">
                    No events on {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">College Resources</h3>
            <div className="space-y-3">
              {[
                { name: "Tutoring Center", icon: BookOpen },
                { name: "Career Services", icon: Briefcase },
                { name: "Student Union", icon: Building2 },
                { name: "Counseling", icon: Heart },
              ].map((resource, i) => (
                <button
                  key={i}
                  className="w-full flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <resource.icon className="size-5 text-primary" />
                  </div>
                  <p>{resource.name}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
