"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlumniCard } from "@/components/dashboard/alumni-card"

export default function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    graduationYear: "",
    degree: "",
    industry: "",
  })

  // Mock alumni data
  const alumni = [
    {
      id: 1,
      name: "Sarah Johnson",
      graduationYear: "2010",
      degree: "Ph.D. in Environmental Science",
      currentPosition: "Research Scientist",
      company: "Global Research Institute",
      location: "Boston, MA",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 2,
      name: "Michael Chen",
      graduationYear: "2015",
      degree: "MBA",
      currentPosition: "Founder & CEO",
      company: "TechStart Innovations",
      location: "San Francisco, CA",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 3,
      name: "Priya Patel",
      graduationYear: "2018",
      degree: "B.S. in Computer Science",
      currentPosition: "Software Engineer",
      company: "Tech Solutions Inc.",
      location: "Seattle, WA",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 4,
      name: "James Wilson",
      graduationYear: "2012",
      degree: "M.S. in Mechanical Engineering",
      currentPosition: "Product Manager",
      company: "Automotive Innovations",
      location: "Detroit, MI",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 5,
      name: "Emily Rodriguez",
      graduationYear: "2016",
      degree: "B.A. in Communications",
      currentPosition: "Marketing Director",
      company: "Creative Media Group",
      location: "New York, NY",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 6,
      name: "David Kim",
      graduationYear: "2014",
      degree: "B.S. in Finance",
      currentPosition: "Investment Analyst",
      company: "Global Investments",
      location: "Chicago, IL",
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  // Filter alumni based on search query and filters
  const filteredAlumni = alumni.filter((alumnus) => {
    const matchesSearch =
      alumnus.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.currentPosition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.company.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesGradYear = filters.graduationYear ? alumnus.graduationYear === filters.graduationYear : true
    const matchesDegree = filters.degree ? alumnus.degree.includes(filters.degree) : true

    return matchesSearch && matchesGradYear && matchesDegree
  })

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Alumni Directory</h2>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by name, position, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-col md:flex-row gap-2">
              <Select
                value={filters.graduationYear}
                onValueChange={(value) => setFilters({ ...filters, graduationYear: value })}
              >
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Graduation Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  <SelectItem value="2010">2010</SelectItem>
                  <SelectItem value="2012">2012</SelectItem>
                  <SelectItem value="2014">2014</SelectItem>
                  <SelectItem value="2015">2015</SelectItem>
                  <SelectItem value="2016">2016</SelectItem>
                  <SelectItem value="2018">2018</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filters.degree} onValueChange={(value) => setFilters({ ...filters, degree: value })}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Degree" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Degrees</SelectItem>
                  <SelectItem value="B.S.">Bachelor of Science</SelectItem>
                  <SelectItem value="B.A.">Bachelor of Arts</SelectItem>
                  <SelectItem value="M.S.">Master of Science</SelectItem>
                  <SelectItem value="MBA">MBA</SelectItem>
                  <SelectItem value="Ph.D.">Ph.D.</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filters.industry} onValueChange={(value) => setFilters({ ...filters, industry: value })}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setFilters({
                    graduationYear: "",
                    degree: "",
                    industry: "",
                  })
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAlumni.length > 0 ? (
          filteredAlumni.map((alumnus) => <AlumniCard key={alumnus.id} alumnus={alumnus} />)
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-muted-foreground">No alumni found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
