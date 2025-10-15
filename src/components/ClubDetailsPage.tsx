import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ClickableUserName } from "./ClickableUserName";
import { ArrowLeft, Users, Calendar, MapPin, Mail, Shield, User, Megaphone, MessageCircle } from "lucide-react";

interface ClubDetailsPageProps {
  clubId: string;
  onBack: () => void;
  onViewAnnouncement?: (announcementId: string, clubId: string) => void;
  onViewUserProfile?: (userId: string) => void;
}

export function ClubDetailsPage({ clubId, onBack, onViewAnnouncement, onViewUserProfile }: ClubDetailsPageProps) {
  // Mock data - in a real app, this would be fetched based on clubId
  const clubData = {
    name: `Club Name ${clubId}`,
    category: "Technology",
    description: "This is a detailed description of the club. We focus on bringing together students who are passionate about technology, innovation, and collaboration. Our club organizes regular workshops, hackathons, and networking events to help members grow their skills and connect with industry professionals.",
    coverImage: "",
    logo: "",
    memberCount: Math.floor(Math.random() * 500) + 50,
    foundedDate: "September 2023",
    meetingLocation: "Student Center Room 205",
    meetingTime: "Every Wednesday, 5:00 PM",
    email: "contact@clubname.edu",
    president: {
      name: "Sarah Johnson",
      email: "sarah.j@student.edu",
      major: "Computer Science",
    },
    vicePresident: {
      name: "Michael Chen",
      email: "michael.c@student.edu",
      major: "Information Technology",
    },
    members: [
      { name: "Emma Davis", major: "Software Engineering", role: "Member" },
      { name: "James Wilson", major: "Computer Science", role: "Member" },
      { name: "Olivia Martinez", major: "Data Science", role: "Treasurer" },
      { name: "Liam Anderson", major: "Cybersecurity", role: "Secretary" },
      { name: "Sophia Taylor", major: "Computer Science", role: "Member" },
      { name: "Noah Brown", major: "IT Management", role: "Member" },
      { name: "Ava Garcia", major: "Software Engineering", role: "Member" },
      { name: "Ethan Rodriguez", major: "Computer Science", role: "Member" },
    ],
    announcements: [
      {
        id: 1,
        title: "Upcoming Hackathon Registration Now Open!",
        content: "We're excited to announce our annual hackathon event! Registration is now open for all members. This year's theme is 'Innovation for Sustainability'. Join us for 24 hours of coding, collaboration, and prizes. Limited spots available!",
        author: "Sarah Johnson",
        role: "President",
        date: "October 5, 2025",
        commentCount: 12,
      },
      {
        id: 2,
        title: "Guest Speaker: Tech Industry Leader",
        content: "We're thrilled to host Maria Rodriguez, CTO of TechCorp, for a special talk on 'The Future of AI in Software Development'. Don't miss this opportunity to learn from an industry expert and network with professionals. Refreshments will be provided!",
        author: "Michael Chen",
        role: "Vice President",
        date: "October 1, 2025",
        commentCount: 8,
      },
      {
        id: 3,
        title: "New Meeting Room - Room 205",
        content: "Starting this week, our regular meetings will be held in the newly renovated Student Center Room 205. The new space has better equipment and more seating. See you all there!",
        author: "Sarah Johnson",
        role: "President",
        date: "September 28, 2025",
        commentCount: 5,
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="size-4 mr-2" />
        Back to Clubs
      </Button>

      {/* Club Header */}
      <Card className="overflow-hidden mb-8">
        <div className="h-48 bg-muted" />
        <div className="p-8">
          <div className="flex items-start gap-6">
            <div className="size-24 bg-muted rounded-full -mt-20 border-4 border-card flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="mb-2">{clubData.name}</h1>
                  <Badge>{clubData.category}</Badge>
                </div>
                <Button>Join Club</Button>
              </div>
              <p className="text-muted-foreground mb-4">{clubData.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4" />
                  <span>{clubData.memberCount} members</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="size-4" />
                  <span>Founded {clubData.foundedDate}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4" />
                  <span>{clubData.meetingLocation}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="size-4" />
                  <span>{clubData.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Announcements Section */}
      <Card className="p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <Megaphone className="size-6 text-primary" />
          <h2>Club Announcements</h2>
        </div>
        <div className="space-y-6">
          {clubData.announcements.map((announcement) => (
            <div key={announcement.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 
                    className="mb-1 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => onViewAnnouncement?.(String(announcement.id), clubId)}
                  >
                    {announcement.title}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    {onViewUserProfile ? (
                      <ClickableUserName 
                        name={announcement.author} 
                        onNavigate={onViewUserProfile}
                      />
                    ) : (
                      <span>{announcement.author}</span>
                    )}
                    <Badge variant="secondary" className="text-xs">{announcement.role}</Badge>
                    <span>•</span>
                    <span>{announcement.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground mb-3">{announcement.content}</p>
              <div className="flex items-center justify-end">
                <button
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => onViewAnnouncement?.(String(announcement.id), clubId)}
                >
                  <MessageCircle className="size-4" />
                  <span>{announcement.commentCount} {announcement.commentCount === 1 ? 'comment' : 'comments'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Leadership Section */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6">
            <h2 className="mb-6">Club Leadership</h2>
            <div className="space-y-6">
              {/* President */}
              <div className="flex items-start gap-4 p-4 border border-border rounded-lg">
                <div className="size-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="size-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {onViewUserProfile ? (
                      <ClickableUserName 
                        name={clubData.president.name} 
                        onNavigate={onViewUserProfile}
                        className="font-medium"
                      />
                    ) : (
                      <h4>{clubData.president.name}</h4>
                    )}
                    <Badge variant="secondary">President</Badge>
                  </div>
                  <p className="text-muted-foreground">{clubData.president.major}</p>
                  <p className="text-muted-foreground">{clubData.president.email}</p>
                </div>
              </div>

              {/* Vice President */}
              <div className="flex items-start gap-4 p-4 border border-border rounded-lg">
                <div className="size-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="size-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {onViewUserProfile ? (
                      <ClickableUserName 
                        name={clubData.vicePresident.name} 
                        onNavigate={onViewUserProfile}
                        className="font-medium"
                      />
                    ) : (
                      <h4>{clubData.vicePresident.name}</h4>
                    )}
                    <Badge variant="secondary">Vice President</Badge>
                  </div>
                  <p className="text-muted-foreground">{clubData.vicePresident.major}</p>
                  <p className="text-muted-foreground">{clubData.vicePresident.email}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Members Section */}
          <Card className="p-6">
            <h2 className="mb-6">Members ({clubData.members.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clubData.members.map((member, i) => (
                <div key={i} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                  <div className="size-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="size-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {onViewUserProfile ? (
                        <ClickableUserName 
                          name={member.name} 
                          onNavigate={onViewUserProfile}
                          className="font-medium truncate"
                        />
                      ) : (
                        <h4 className="truncate">{member.name}</h4>
                      )}
                      {member.role !== "Member" && (
                        <Badge variant="outline" className="text-xs">{member.role}</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground truncate">{member.major}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="mb-4">Meeting Schedule</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="size-5 text-primary mt-1" />
                <div>
                  <p>{clubData.meetingTime}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-primary mt-1" />
                <div>
                  <p>{clubData.meetingLocation}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-3 border border-border rounded-lg">
                  <h4 className="mb-1">Event {i}</h4>
                  <p className="text-muted-foreground">Oct {15 + i}, 2025</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
