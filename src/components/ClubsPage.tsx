import { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Search, Filter, Users, X } from "lucide-react";

interface ClubsPageProps {
  onViewDetails: (clubId: string) => void;
}

export function ClubsPage({ onViewDetails }: ClubsPageProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const categories = ["All", "Academic", "Sports", "Arts", "Technology", "Social"];
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-[32px]">Browse Clubs</h1>
        <p className="text-muted-foreground">
          Discover and join student organizations
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search clubs..." className="pl-10" />
        </div>
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Filter className="size-4 mr-2" />
              Filter
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter Clubs</SheetTitle>
            </SheetHeader>
            
            <div className="mt-6 space-y-6">
              {/* Clear All Filters Button */}
              <Button variant="outline" className="w-full" onClick={() => {}}>
                <X className="size-4 mr-2" />
                Clear All Filters
              </Button>

              <Separator />

              {/* Category / Type */}
              <div className="space-y-4">
                <h4>Category / Type</h4>
                <div className="space-y-3">
                  {["Academic", "Sports", "Arts", "Tech", "Music", "Cultural", "Social"].map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox id={`category-${category}`} />
                      <Label 
                        htmlFor={`category-${category}`}
                        className="cursor-pointer"
                      >
                        {category}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Membership Size */}
              <div className="space-y-4">
                <h4>Membership Size</h4>
                <div className="space-y-3">
                  {[
                    { label: "Small", description: "1-50 members" },
                    { label: "Medium", description: "51-150 members" },
                    { label: "Large", description: "150+ members" }
                  ].map((size) => (
                    <div key={size.label} className="flex items-center space-x-2">
                      <Checkbox id={`size-${size.label}`} />
                      <Label 
                        htmlFor={`size-${size.label}`}
                        className="cursor-pointer flex flex-col"
                      >
                        <span>{size.label}</span>
                        <span className="text-muted-foreground">{size.description}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Activity Level */}
              <div className="space-y-4">
                <h4>Activity Level</h4>
                <div className="space-y-3">
                  {[
                    { label: "High", description: "Weekly events" },
                    { label: "Medium", description: "Monthly events" },
                    { label: "Low", description: "Occasional events" }
                  ].map((activity) => (
                    <div key={activity.label} className="flex items-center space-x-2">
                      <Checkbox id={`activity-${activity.label}`} />
                      <Label 
                        htmlFor={`activity-${activity.label}`}
                        className="cursor-pointer flex flex-col"
                      >
                        <span>{activity.label}</span>
                        <span className="text-muted-foreground">{activity.description}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* New / Popular */}
              <div className="space-y-4">
                <h4>Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="new-clubs" />
                    <Label htmlFor="new-clubs" className="cursor-pointer">
                      New Clubs (Created in last 30 days)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="popular-clubs" />
                    <Label htmlFor="popular-clubs" className="cursor-pointer">
                      Popular (Most members)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="trending-clubs" />
                    <Label htmlFor="trending-clubs" className="cursor-pointer">
                      Trending (Most active)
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

      {/* Categories */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={category === "All" ? "default" : "outline"}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="h-32 bg-muted" />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="size-16 bg-muted rounded-full -mt-12 border-4 border-card" />
                <Button size="sm">Join</Button>
              </div>
              <h3>Club Name {i + 1}</h3>
              <p className="text-muted-foreground mb-4">
                This is a placeholder description for the club. It highlights the club's mission and activities.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4" />
                  <span>{Math.floor(Math.random() * 500) + 50} members</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onViewDetails(String(i + 1))}
                >
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
