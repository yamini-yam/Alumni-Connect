"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { CalendarPlus, MapPin, Clock, Users } from "lucide-react"

export default function EventsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  // Mock events data
  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Alumni Reunion",
      date: "June 15, 2025",
      time: "6:00 PM - 10:00 PM",
      location: "University Grand Hall",
      description: "Join us for our annual alumni reunion event with dinner, networking, and special guest speakers.",
      attendees: 87,
      category: "Networking",
    },
    {
      id: 2,
      title: "Career Fair",
      date: "July 10, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "University Conference Center",
      description: "Connect with employers and explore career opportunities across various industries.",
      attendees: 120,
      category: "Career",
    },
    {
      id: 3,
      title: "Tech Industry Panel",
      date: "July 25, 2025",
      time: "2:00 PM - 4:00 PM",
      location: "Virtual Event",
      description: "Join alumni working in the tech industry for insights on current trends and career advice.",
      attendees: 45,
      category: "Educational",
    },
  ]

  const pastEvents = [
    {
      id: 4,
      title: "Homecoming Weekend",
      date: "October 15, 2024",
      time: "All Day",
      location: "University Campus",
      description: "A weekend of activities celebrating our university's heritage and alumni achievements.",
      attendees: 250,
      category: "Social",
    },
    {
      id: 5,
      title: "Alumni Mentorship Workshop",
      date: "March 5, 2025",
      time: "1:00 PM - 3:00 PM",
      location: "Business School Auditorium",
      description: "Learn how to become an effective mentor to current students and recent graduates.",
      attendees: 35,
      category: "Educational",
    },
  ]

  // Mock event dates for the calendar
  const eventDates = [
    new Date(2025, 5, 15), // June 15, 2025
    new Date(2025, 6, 10), // July 10, 2025
    new Date(2025, 6, 25), // July 25, 2025
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Events</h2>
        <Button className="bg-purple-700 hover:bg-purple-800">
          <CalendarPlus className="mr-2 h-4 w-4" />
          Create Event
        </Button>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="my-events">My Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastEvents.map((event) => (
            <EventCard key={event.id} event={event} isPast />
          ))}
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    modifiers={{
                      event: eventDates,
                    }}
                    modifiersStyles={{
                      event: {
                        fontWeight: "bold",
                        backgroundColor: "#9333ea",
                        color: "white",
                        borderRadius: "50%",
                      },
                    }}
                  />
                </div>
                <div className="md:w-1/2">
                  <h3 className="text-lg font-semibold mb-4">Events on Selected Date</h3>
                  {date &&
                  eventDates.some(
                    (d) =>
                      d.getDate() === date.getDate() &&
                      d.getMonth() === date.getMonth() &&
                      d.getFullYear() === date.getFullYear(),
                  ) ? (
                    <div className="space-y-4">
                      {upcomingEvents
                        .filter((event) => {
                          const eventDate = new Date(event.date)
                          return (
                            eventDate.getDate() === date.getDate() &&
                            eventDate.getMonth() === date.getMonth() &&
                            eventDate.getFullYear() === date.getFullYear()
                          )
                        })
                        .map((event) => (
                          <div key={event.id} className="border p-4 rounded-md">
                            <h4 className="font-semibold">{event.title}</h4>
                            <p className="text-sm text-muted-foreground">{event.time}</p>
                            <p className="text-sm text-muted-foreground">{event.location}</p>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No events scheduled for this date.</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="my-events" className="space-y-4">
          <Card>
            <CardContent className="p-6 text-center py-12">
              <p className="text-muted-foreground">You haven't registered for any events yet.</p>
              <Button variant="outline" className="mt-4">
                Browse Upcoming Events
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EventCard({ event, isPast = false }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{event.title}</CardTitle>
            <CardDescription>{event.description}</CardDescription>
          </div>
          <Badge
            variant={isPast ? "outline" : "default"}
            className={isPast ? "border-gray-300 text-gray-500" : "bg-purple-700"}
          >
            {event.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center text-sm">
            <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-sm">
            <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center text-sm">
            <Users className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{event.attendees} attending</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        {isPast ? (
          <Button variant="outline">View Details</Button>
        ) : (
          <div className="flex gap-2">
            <Button className="bg-purple-700 hover:bg-purple-800">Register</Button>
            <Button variant="outline">View Details</Button>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
