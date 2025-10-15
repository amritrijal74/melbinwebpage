import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Settings, Mail, Phone, MapPin, Shield, Users, Calendar, BarChart3, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface ProfilePageProps {
  currentUser?: {
    firstName: string;
    lastName: string;
    email: string;
    studentId: string;
  } | null;
}

export function ProfilePage({ currentUser }: ProfilePageProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  // Check if user is admin (for demo purposes, checking if email contains "admin")
  const isAdmin = currentUser?.email.toLowerCase().includes("admin") || false;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <Card className="p-8 mb-6">
          <div className="flex items-start gap-6">
            <div className="size-24 bg-muted rounded-full" />
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2>{currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : "Student Name"}</h2>
                  <p className="text-muted-foreground">Computer Science, Class of 2026</p>
                  <div className="flex gap-2 mt-2">
                    {currentUser && (
                      <Badge variant="outline">ID: {currentUser.studentId}</Badge>
                    )}
                    {isAdmin && (
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        <Shield className="size-3 mr-1" />
                        Administrator
                      </Badge>
                    )}
                  </div>
                </div>
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline">
                      <Settings className="size-4 mr-2" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Edit Profile</DialogTitle>
                      <DialogDescription>
                        Update your profile information and settings
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <Label>Full Name</Label>
                        <Input placeholder="Enter your name" defaultValue="Student Name" />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input type="email" placeholder="Enter your email" defaultValue="student@university.edu" />
                      </div>
                      <div>
                        <Label>Phone Number</Label>
                        <Input type="tel" placeholder="Enter your phone" defaultValue="(555) 123-4567" />
                      </div>
                      <div>
                        <Label>Major</Label>
                        <Input placeholder="Enter your major" defaultValue="Computer Science" />
                      </div>
                      <div>
                        <Label>Class Year</Label>
                        <Input placeholder="Enter class year" defaultValue="Class of 2026" />
                      </div>
                      <div>
                        <Label>Location</Label>
                        <Input placeholder="Enter location" defaultValue="Campus Housing" />
                      </div>
                      <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => setIsEditDialogOpen(false)}>
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="flex gap-4 mt-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="size-4" />
                  <span>{currentUser?.email || "student@university.edu"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="size-4" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  <span>Campus Housing</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="clubs">
          <TabsList className="mb-6">
            <TabsTrigger value="clubs">My Clubs</TabsTrigger>
            <TabsTrigger value="events">My Events</TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="admin">
                <Shield className="size-4 mr-2" />
                Admin Panel
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="clubs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 bg-muted rounded-full" />
                    <div className="flex-1">
                      <h4>Club Name {i + 1}</h4>
                      <p className="text-muted-foreground">Member since 2024</p>
                      <div className="flex gap-2 mt-2">
                        <Badge>Member</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events">
            <Card className="p-6">
              <h3 className="mb-4">Registered Events</h3>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4>Event Title {i + 1}</h4>
                      <p className="text-muted-foreground">Oct {15 + i}, 2025 at 6:00 PM</p>
                    </div>
                    <Button variant="outline">View Details</Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {isAdmin && (
            <TabsContent value="admin">
              <div className="space-y-6">
                <Alert>
                  <Shield className="size-4" />
                  <AlertDescription>
                    You have administrator privileges. Use these tools to manage clubs, events, and users.
                  </AlertDescription>
                </Alert>

                {/* Admin Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Users className="size-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Users</p>
                        <h3>1,245</h3>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg">
                        <Users className="size-6 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-muted-foreground">Active Clubs</p>
                        <h3>24</h3>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-green-500/10 rounded-lg">
                        <Calendar className="size-6 text-green-500" />
                      </div>
                      <div>
                        <p className="text-muted-foreground">Upcoming Events</p>
                        <h3>18</h3>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Admin Actions */}
                <Card className="p-6">
                  <h3 className="mb-4">Admin Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button className="justify-start h-auto p-4" variant="outline">
                      <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="size-5" />
                          <span>Manage Clubs</span>
                        </div>
                        <p className="text-muted-foreground">Create, edit, and delete student clubs</p>
                      </div>
                    </Button>
                    <Button className="justify-start h-auto p-4" variant="outline">
                      <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="size-5" />
                          <span>Manage Events</span>
                        </div>
                        <p className="text-muted-foreground">Create, edit, and delete events</p>
                      </div>
                    </Button>
                    <Button className="justify-start h-auto p-4" variant="outline">
                      <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="size-5" />
                          <span>User Management</span>
                        </div>
                        <p className="text-muted-foreground">Manage user accounts and permissions</p>
                      </div>
                    </Button>
                    <Button className="justify-start h-auto p-4" variant="outline">
                      <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <BarChart3 className="size-5" />
                          <span>View Analytics</span>
                        </div>
                        <p className="text-muted-foreground">Access detailed reports and statistics</p>
                      </div>
                    </Button>
                  </div>
                </Card>

                {/* Recent Activity */}
                <Card className="p-6">
                  <h3 className="mb-4">Recent Admin Activity</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Created new club", detail: "Photography Club", time: "2h ago" },
                      { action: "Approved event", detail: "Cultural Festival 2025", time: "5h ago" },
                      { action: "Updated user permissions", detail: "3 users modified", time: "1d ago" },
                      { action: "Published announcement", detail: "Spring Semester Events", time: "2d ago" },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p>{activity.action}</p>
                          <p className="text-muted-foreground">{activity.detail}</p>
                        </div>
                        <span className="text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}
