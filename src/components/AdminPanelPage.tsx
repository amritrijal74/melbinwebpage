import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { BarChart, Users, Calendar, Settings, Plus, MoreHorizontal } from "lucide-react";

export function AdminPanelPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1>Admin Panel</h1>
        <p className="text-muted-foreground">
          Manage clubs, events, and users
        </p>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Users className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground">Total Users</p>
              <h2>1,247</h2>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Calendar className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground">Active Events</p>
              <h2>18</h2>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Users className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground">Registered Clubs</p>
              <h2>24</h2>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <BarChart className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground">Pending Approvals</p>
              <h2>7</h2>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="clubs">
        <TabsList className="mb-6">
          <TabsTrigger value="clubs">Clubs</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="clubs">
          <Card>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3>Manage Clubs</h3>
              <Button>
                <Plus className="size-4 mr-2" />
                Add Club
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Club Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Members</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 8 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>Club Name {i + 1}</TableCell>
                    <TableCell>Academic</TableCell>
                    <TableCell>{Math.floor(Math.random() * 500) + 50}</TableCell>
                    <TableCell>
                      <Badge variant={i % 3 === 0 ? "default" : "secondary"}>
                        {i % 3 === 0 ? "Active" : "Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="events">
          <Card>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3>Manage Events</h3>
              <Button>
                <Plus className="size-4 mr-2" />
                Add Event
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event Name</TableHead>
                  <TableHead>Club</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Registrations</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 8 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>Event Title {i + 1}</TableCell>
                    <TableCell>Club Name {i + 1}</TableCell>
                    <TableCell>Oct {10 + i}, 2025</TableCell>
                    <TableCell>{Math.floor(Math.random() * 100) + 10}</TableCell>
                    <TableCell>
                      <Badge>{i % 2 === 0 ? "Upcoming" : "Past"}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3>Manage Users</h3>
              <Button>
                <Plus className="size-4 mr-2" />
                Add User
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Clubs</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 8 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>Student {i + 1}</TableCell>
                    <TableCell>student{i + 1}@laguardia.edu</TableCell>
                    <TableCell>
                      <Badge variant="outline">{i % 4 === 0 ? "Admin" : "Member"}</Badge>
                    </TableCell>
                    <TableCell>{Math.floor(Math.random() * 5) + 1}</TableCell>
                    <TableCell>
                      <Badge>Active</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="p-6">
            <h3 className="mb-4">System Settings</h3>
            <div className="space-y-4">
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4>Email Notifications</h4>
                    <p className="text-muted-foreground">Send email updates to users</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4>Event Approval</h4>
                    <p className="text-muted-foreground">Require admin approval for events</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4>Club Registration</h4>
                    <p className="text-muted-foreground">Manage club registration settings</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
