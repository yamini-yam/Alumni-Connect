import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare, UserPlus } from "lucide-react"

export function AlumniCard({ alumnus }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={alumnus.image || "/placeholder.svg"} alt={alumnus.name} />
            <AvatarFallback>
              {alumnus.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-lg">{alumnus.name}</h3>
            <p className="text-sm text-muted-foreground">{alumnus.currentPosition}</p>
            <p className="text-sm text-muted-foreground">{alumnus.company}</p>
            <div className="mt-2">
              <p className="text-xs">{alumnus.degree}</p>
              <p className="text-xs">Class of {alumnus.graduationYear}</p>
              <p className="text-xs">{alumnus.location}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1">
          <MessageSquare className="mr-2 h-4 w-4" />
          Message
        </Button>
        <Button variant="outline" size="sm" className="flex-1">
          <UserPlus className="mr-2 h-4 w-4" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  )
}
