import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ArrowLeft, User, Mail, Calendar, Award, Users } from "lucide-react";

interface UserProfilePageProps {
  userId: string;
  onBack: () => void;
}

export function UserProfilePage({ userId, onBack }: UserProfilePageProps) {
  // Mock user data - in a real app, this would be fetched based on userId
  const userProfiles: Record<string, any> = {
    "sarah-johnson": {
      name: "Sarah Johnson",
      email: "sarah.j@student.edu",
      major: "Computer Science",
      year: "Senior",
      studentId: "20210123",
      joinDate: "September 2021",
      bio: "Passionate about technology and innovation. As president of the Coding Club, I love bringing students together to create amazing projects. When I'm not coding, you can find me mentoring first-year students or competing in hackathons. Always excited to collaborate on sustainable tech solutions!",
      clubs: ["Coding Club (President)", "Debate Society", "Environmental Club"],
      eventsAttended: 24,
      achievements: ["HackNYC 2025 Winner", "Dean's List 2024"],
    },
    "michael-chen": {
      name: "Michael Chen",
      email: "michael.c@student.edu",
      major: "Information Technology",
      year: "Junior",
      studentId: "20220456",
      joinDate: "September 2022",
      bio: "IT enthusiast with a focus on cybersecurity and network infrastructure. As Vice President of the Coding Club, I help organize workshops and speaker events. I'm dedicated to making technology accessible to everyone and enjoy teaching others about digital security and best practices.",
      clubs: ["Coding Club (Vice President)", "Cybersecurity Club"],
      eventsAttended: 18,
      achievements: ["Cybersecurity Competition Finalist"],
    },
    "emma-davis": {
      name: "Emma Davis",
      email: "emma.d@student.edu",
      major: "Software Engineering",
      year: "Sophomore",
      studentId: "20230789",
      joinDate: "September 2023",
      bio: "Aspiring software engineer passionate about building user-friendly applications. I love participating in hackathons and collaborative coding sessions. Always eager to learn new technologies and frameworks. Currently exploring mobile app development and AI integration in everyday applications.",
      clubs: ["Coding Club", "Women in Tech", "Innovation Lab"],
      eventsAttended: 15,
      achievements: ["Best UI/UX Design Award"],
    },
    "james-wilson": {
      name: "James Wilson",
      email: "james.w@student.edu",
      major: "Computer Science",
      year: "Junior",
      studentId: "20220234",
      joinDate: "September 2022",
      bio: "Computer science student with interests in machine learning and data science. I enjoy solving complex problems and working on research projects. Active member of multiple tech clubs where I contribute to open-source projects and mentor newer members.",
      clubs: ["Coding Club", "AI Research Group", "Data Science Club"],
      eventsAttended: 21,
      achievements: ["Research Paper Published"],
    },
    "olivia-martinez": {
      name: "Olivia Martinez",
      email: "olivia.m@student.edu",
      major: "Data Science",
      year: "Senior",
      studentId: "20210567",
      joinDate: "September 2021",
      bio: "Data science major specializing in analytics and visualization. As treasurer of the Coding Club, I ensure our club runs smoothly. Passionate about using data to drive meaningful insights and solve real-world problems. Love teaching others about statistics and data analysis.",
      clubs: ["Coding Club (Treasurer)", "Data Science Club", "Statistics Society"],
      eventsAttended: 27,
      achievements: ["Data Analytics Competition Winner"],
    },
    "current-user": {
      name: "Current User",
      email: "current.user@student.edu",
      major: "Computer Science",
      year: "Sophomore",
      studentId: "20230001",
      joinDate: "September 2023",
      bio: "Enthusiastic student actively participating in campus clubs and events. I'm passionate about learning, connecting with peers, and contributing to our vibrant campus community. Always looking for new opportunities to grow and make meaningful connections with fellow students.",
      clubs: ["Coding Club", "Photography Club", "Debate Society"],
      eventsAttended: 8,
      achievements: ["Active Participant Award"],
    },
  };

  // Default profile if user not found
  const defaultProfile = {
    name: userId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    email: `${userId}@student.edu`,
    major: "Undeclared",
    year: "Student",
    studentId: "N/A",
    joinDate: "N/A",
    bio: "This student is an active member of the LaGuardiaHub community, participating in various clubs and events. They are dedicated to learning, growing, and contributing to campus life.",
    clubs: [],
    eventsAttended: 0,
    achievements: [],
  };

  const userData = userProfiles[userId] || defaultProfile;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="size-4 mr-2" />
        Back
      </Button>

      {/* Profile Header */}
      <Card className="p-8 mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="size-32 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
            <User className="size-16 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="mb-2">{userData.name}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{userData.major}</Badge>
              <Badge variant="outline">{userData.year}</Badge>
            </div>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="size-4" />
                <span>{userData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="size-4" />
                <span>Member since {userData.joinDate}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Biography */}
      <Card className="p-6 mb-6">
        <h3 className="mb-4">About</h3>
        <p className="text-muted-foreground leading-relaxed">{userData.bio}</p>
      </Card>

      {/* Stats and Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Clubs */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="size-5 text-primary" />
            <h3>Clubs ({userData.clubs.length})</h3>
          </div>
          {userData.clubs.length > 0 ? (
            <ul className="space-y-2">
              {userData.clubs.map((club: string, index: number) => (
                <li key={index} className="text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{club}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">Not a member of any clubs yet</p>
          )}
        </Card>

        {/* Activity & Achievements */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="size-5 text-primary" />
            <h3>Activity & Achievements</h3>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-muted-foreground mb-2">Events Attended</p>
              <p className="text-primary">{userData.eventsAttended}</p>
            </div>
            <Separator />
            {userData.achievements.length > 0 ? (
              <div>
                <p className="text-muted-foreground mb-2">Achievements</p>
                <ul className="space-y-1">
                  {userData.achievements.map((achievement: string, index: number) => (
                    <li key={index} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-muted-foreground">No achievements yet</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
