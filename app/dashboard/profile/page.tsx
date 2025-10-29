"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { updateProfile } from "@/app/actions/profile"

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setMessage({ type: "", text: "" })

    try {
      const result = await updateProfile(formData)

      if (result.success) {
        setMessage({ type: "success", text: "Profile updated successfully!" })
      } else {
        setMessage({ type: "error", text: result.error || "Failed to update profile." })
      }
    } catch (err) {
      setMessage({ type: "error", text: "An unexpected error occurred." })
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Profile</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <Avatar className="h-32 w-32">
                <AvatarImage src="/placeholder.svg?height=128&width=128" alt="Profile" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="mt-4">
                <Button variant="outline" size="sm">
                  Change Picture
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Profile Visibility</CardTitle>
              <CardDescription>Control who can see your profile information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Email Address</span>
                  <span className="text-sm text-purple-600">Alumni Only</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Phone Number</span>
                  <span className="text-sm text-purple-600">Private</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Current Position</span>
                  <span className="text-sm text-purple-600">Public</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Education History</span>
                  <span className="text-sm text-purple-600">Public</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="mt-4">
                Edit Privacy Settings
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:w-2/3">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="career">Career</TabsTrigger>
            </TabsList>
            <TabsContent value="personal" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <form action={handleSubmit}>
                  <CardContent className="space-y-4">
                    {message.text && (
                      <div
                        className={`p-3 rounded-md ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      >
                        {message.text}
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" name="firstName" defaultValue="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" name="lastName" defaultValue="Doe" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" defaultValue="john.doe@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" defaultValue="+1 (555) 123-4567" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" name="location" defaultValue="New York, NY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        name="bio"
                        rows={4}
                        defaultValue="Software engineer with a passion for education technology. Alumni of Computer Science, class of 2018."
                      />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>
            <TabsContent value="education" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Education History</CardTitle>
                  <CardDescription>Add or update your educational background</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="border p-4 rounded-md">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">University of Example</h4>
                          <p className="text-sm text-muted-foreground">Bachelor of Science in Computer Science</p>
                          <p className="text-sm text-muted-foreground">2014 - 2018</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="border p-4 rounded-md">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">Example Technical College</h4>
                          <p className="text-sm text-muted-foreground">Associate's Degree in Information Technology</p>
                          <p className="text-sm text-muted-foreground">2012 - 2014</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                    <Button variant="outline">+ Add Education</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="career" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Career Information</CardTitle>
                  <CardDescription>Add or update your work experience</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="border p-4 rounded-md">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">Senior Software Engineer</h4>
                          <p className="text-sm text-muted-foreground">Tech Innovations Inc.</p>
                          <p className="text-sm text-muted-foreground">2020 - Present</p>
                          <p className="text-sm mt-2">
                            Leading development of cloud-based solutions for enterprise clients.
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="border p-4 rounded-md">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">Software Developer</h4>
                          <p className="text-sm text-muted-foreground">Digital Solutions LLC</p>
                          <p className="text-sm text-muted-foreground">2018 - 2020</p>
                          <p className="text-sm mt-2">Developed web applications using React and Node.js.</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                    <Button variant="outline">+ Add Experience</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
