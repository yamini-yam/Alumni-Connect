import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"

export function UpcomingEvents() {
  const events = [
    {
      id: 1,
      title: "Annual Alumni Reunion",
      date: "June 15, 2025",
      time: "6:00 PM - 10:00 PM",
      location: "University Grand Hall",
    },
    {
      id: 2,
      title: "Career Fair",
      date: "July 10, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "University Conference Center",
    },
    {
      id: 3,
      title: "Tech Industry Panel",
      date: "July 25, 2025",
      time: "2:00 PM - 4:00 PM",
      location: "Virtual Event",
    },
  ]

  return (
    <div className="space-y-4">
      {events.map((event) => (
        <div key={event.id} className="border rounded-md p-4">
          <h3 className="font-medium">{event.title}</h3>
          <div className="mt-2 space-y-1">
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-2 h-4 w-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="mr-2 h-4 w-4" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-2 h-4 w-4" />
              <span>{event.location}</span>
            </div>
          </div>
          <div className="mt-3">
            <Button variant="outline" size="sm">
              RSVP
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
