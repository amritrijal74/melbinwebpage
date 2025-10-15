import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Calendar, MapPin, Clock, Users, Filter, X, CalendarDays } from "lucide-react";
import { Calendar as CalendarComponent } from "./ui/calendar";

interface EventsPageProps {
  onViewDetails?: (eventId: string) => void;
}

export function EventsPage({ onViewDetails }: EventsPageProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1>Events</h1>
          <p className="text-muted-foreground">
            Discover upcoming club events and activities
          </p>
        </div>
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Filter className="size-4 mr-2" />
              Filter Events
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter Events</SheetTitle>
            </SheetHeader>
            
            <div className="mt-6 space-y-6">
              {/* Clear All Filters Button */}
              <Button variant="outline" className="w-full" onClick={() => setSelectedDate(undefined)}>
                <X className="size-4 mr-2" />
                Clear All Filters
              </Button>

              <Separator />

              {/* Date / Time */}
              <div className="space-y-4">
                <h4>Date / Time</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="today" />
                    <Label htmlFor="today" className="cursor-pointer">
                      Today
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="this-week" />
                    <Label htmlFor="this-week" className="cursor-pointer">
                      This Week
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="this-month" />
                    <Label htmlFor="this-month" className="cursor-pointer">
                      This Month
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="next-month" />
                    <Label htmlFor="next-month" className="cursor-pointer">
                      Next Month
                    </Label>
                  </div>
                </div>
                
                {/* Specific Date Picker */}
                <div className="space-y-2">
                  <Label>Specific Date</Label>
                  <div className="border border-border rounded-lg p-3">
                    <CalendarComponent
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md"
                    />
                  </div>
                  {selectedDate && (
                    <p className="text-muted-foreground">
                      Selected: {selectedDate.toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              {/* Event Type */}
              <div className="space-y-4">
                <h4>Event Type</h4>
                <div className="space-y-3">
                  {["Social", "Workshop", "Seminar", "Sports", "Performance", "Fundraising", "Networking"].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox id={`type-${type}`} />
                      <Label 
                        htmlFor={`type-${type}`}
                        className="cursor-pointer"
                      >
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Location */}
              <div className="space-y-4">
                <h4>Location</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="online" />
                    <Label htmlFor="online" className="cursor-pointer">
                      Online
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="main-building" />
                    <Label htmlFor="main-building" className="cursor-pointer">
                      Main Building
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="student-center" />
                    <Label htmlFor="student-center" className="cursor-pointer">
                      Student Center
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="library" />
                    <Label htmlFor="library" className="cursor-pointer">
                      Library
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="auditorium" />
                    <Label htmlFor="auditorium" className="cursor-pointer">
                      Auditorium
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="outdoor" />
                    <Label htmlFor="outdoor" className="cursor-pointer">
                      Outdoor / Campus Grounds
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Popularity / Attendance */}
              <div className="space-y-4">
                <h4>Popularity / Attendance</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="trending" />
                    <Label htmlFor="trending" className="cursor-pointer">
                      Trending Now
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="most-popular" />
                    <Label htmlFor="most-popular" className="cursor-pointer">
                      Most Popular (100+ attendees)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="small-group" />
                    <Label htmlFor="small-group" className="cursor-pointer">
                      Small Group (Under 30 attendees)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="spots-available" />
                    <Label htmlFor="spots-available" className="cursor-pointer">
                      Spots Available
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Registration Status */}
              <div className="space-y-4">
                <h4>Registration Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="registered" />
                    <Label htmlFor="registered" className="cursor-pointer">
                      Registered (My RSVPs)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="open-registration" />
                    <Label htmlFor="open-registration" className="cursor-pointer">
                      Open Registration
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="closing-soon" />
                    <Label htmlFor="closing-soon" className="cursor-pointer">
                      Registration Closing Soon
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="free-events" />
                    <Label htmlFor="free-events" className="cursor-pointer">
                      Free Events
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Apply Button */}
              <div className="flex gap-3">
                <Button className="flex-1" onClick={() => setIsFilterOpen(false)}>
                  Apply Filters
                </Button>
                <Button variant="outline" onClick={() => setIsFilterOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <Tabs defaultValue="upcoming" className="mb-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="my-events">My Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="p-6">
                <div className="flex gap-6">
                  <div className="size-24 bg-muted rounded-lg flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3>Event Title {i + 1}</h3>
                        <p className="text-muted-foreground">
                          Hosted by Club Name
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline"
                          onClick={() => onViewDetails?.(String(i + 1))}
                        >
                          View Details
                        </Button>
                        <Button>RSVP</Button>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Join us for an exciting event featuring workshops, networking, and fun activities. This is a great opportunity to connect with fellow students.
                    </p>
                    <div className="flex flex-wrap gap-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-4" />
                        <span>Oct {10 + i}, 2025</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="size-4" />
                        <span>6:00 PM - 8:00 PM</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4" />
                        <span>Student Center Room {100 + i}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="size-4" />
                        <span>{Math.floor(Math.random() * 50) + 10} registered</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="past">
          <p className="text-muted-foreground text-center py-8">
            Past events will be displayed here
          </p>
        </TabsContent>

        <TabsContent value="my-events">
          <p className="text-muted-foreground text-center py-8">
            Your registered events will be displayed here
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
