import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Mail, CheckCircle } from "lucide-react";

interface EventDetailsPageProps {
  eventId: string;
  onBack: () => void;
}

export function EventDetailsPage({ eventId, onBack }: EventDetailsPageProps) {
  // Mock data - in a real app, this would be fetched based on eventId
  const eventData = {
    title: `Event Title ${eventId}`,
    bannerImage: "",
    date: "October 15, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Student Center Room 305",
    description: "Join us for an exciting event featuring workshops, networking, and fun activities. This is a great opportunity to connect with fellow students and learn new skills. We'll have industry professionals sharing their experiences, hands-on workshops where you can practice what you learn, and plenty of time for networking with peers who share your interests. Whether you're new to the club or a longtime member, this event has something for everyone. Don't miss out on this chance to grow your network and enhance your skills!",
    organizer: {
      name: "Tech Club",
      contact: "techclub@laguardia.edu",
      president: "Sarah Johnson",
    },
    registeredCount: 45,
    capacity: 100,
    hasRSVPd: true,
    category: "Workshop",
    tags: ["Technology", "Networking", "Career Development"],
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="size-4 mr-2" />
        Back to Events
      </Button>

      {/* Event Banner */}
      <Card className="overflow-hidden mb-8">
        <div className="h-64 bg-muted" />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="mb-2">{eventData.title}</h1>
                <div className="flex items-center gap-2 mb-3">
                  <Badge>{eventData.category}</Badge>
                  {eventData.hasRSVPd && (
                    <Badge variant="secondary" className="gap-1">
                      <CheckCircle className="size-3" />
                      You're registered
                    </Badge>
                  )}
                </div>
              </div>
              <Button size="lg">
                {eventData.hasRSVPd ? "Cancel RSVP" : "RSVP Now"}
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="size-5 text-primary" />
                <span>{eventData.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-5 text-primary" />
                <span>{eventData.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                <span>{eventData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="size-5 text-primary" />
                <span>{eventData.registeredCount} / {eventData.capacity} registered</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Event Description */}
          <Card className="p-6">
            <h2 className="mb-4">About This Event</h2>
            <p className="text-muted-foreground leading-relaxed">
              {eventData.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {eventData.tags.map((tag, i) => (
                <Badge key={i} variant="outline">{tag}</Badge>
              ))}
            </div>
          </Card>

          {/* What to Expect */}
          <Card className="p-6">
            <h2 className="mb-4">What to Expect</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Interactive workshops and hands-on activities</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Networking opportunities with industry professionals</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Q&A session with guest speakers</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Refreshments and snacks provided</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Certificate of participation for attendees</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Organizer Info */}
          <Card className="p-6">
            <h3 className="mb-4">Organized By</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="size-12 bg-muted rounded-full flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="mb-1">{eventData.organizer.name}</h4>
                  <p className="text-muted-foreground">
                    President: {eventData.organizer.president}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4 text-primary" />
                <a 
                  href={`mailto:${eventData.organizer.contact}`}
                  className="hover:text-primary transition-colors"
                >
                  {eventData.organizer.contact}
                </a>
              </div>
            </div>
          </Card>

          {/* Event Stats */}
          <Card className="p-6">
            <h3 className="mb-4">Event Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground mb-1">Attendance</p>
                <div className="flex items-baseline gap-2">
                  <h2>{eventData.registeredCount}</h2>
                  <span className="text-muted-foreground">/ {eventData.capacity} spots</span>
                </div>
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary"
                    style={{ width: `${(eventData.registeredCount / eventData.capacity) * 100}%` }}
                  />
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-muted-foreground mb-1">Registration Status</p>
                <p>
                  {eventData.capacity - eventData.registeredCount > 0 
                    ? `${eventData.capacity - eventData.registeredCount} spots remaining` 
                    : "Event is full"}
                </p>
              </div>
            </div>
          </Card>

          {/* Share Event */}
          <Card className="p-6">
            <h3 className="mb-4">Share Event</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full">
                Share on Social Media
              </Button>
              <Button variant="outline" className="w-full">
                Copy Event Link
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
