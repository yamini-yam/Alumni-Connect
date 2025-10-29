"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlumniCard } from "@/components/dashboard/alumni-card"

export function Search() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    graduationYear: "",
    degree: "",
    industry: "",
    location: "",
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
  ]

  // Filter alumni based on search query and filters
  const filteredAlumni = alumni.filter((alumnus) => {
    const matchesSearch =
      alumnus.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.currentPosition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alumnus.company.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesGradYear = filters.graduationYear ? alumnus.graduationYear === filters.graduationYear : true
    const matchesDegree = filters.degree ? alumnus.degree.includes(filters.degree) : true
    const matchesLocation = filters.location ? alumnus.location.includes(filters.location) : true

    return matchesSearch && matchesGradYear && matchesDegree && matchesLocation
  })

  return (
    <div>
      <div className="space-y-4">
        <Input
          placeholder="Search by name, position, or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            value={filters.graduationYear}
            onValueChange={(value) => setFilters({ ...filters, graduationYear: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Graduation Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              <SelectItem value="2010">2010</SelectItem>
              <SelectItem value="2012">2012</SelectItem>
              <SelectItem value="2015">2015</SelectItem>
              <SelectItem value="2018">2018</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.degree} onValueChange={(value) => setFilters({ ...filters, degree: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Degree" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Degrees</SelectItem>
              <SelectItem value="B.S.">Bachelor of Science</SelectItem>
              <SelectItem value="M.S.">Master of Science</SelectItem>
              <SelectItem value="MBA">MBA</SelectItem>
              <SelectItem value="Ph.D.">Ph.D.</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.industry} onValueChange={(value) => setFilters({ ...filters, industry: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Industries</SelectItem>
              <SelectItem value="tech">Technology</SelectItem>
              <SelectItem value="research">Research</SelectItem>
              <SelectItem value="automotive">Automotive</SelectItem>
              <SelectItem value="education">Education</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filters.location} onValueChange={(value) => setFilters({ ...filters, location: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Boston">Boston</SelectItem>
              <SelectItem value="San Francisco">San Francisco</SelectItem>
              <SelectItem value="Seattle">Seattle</SelectItem>
              <SelectItem value="Detroit">Detroit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="outline"
          onClick={() => {
            setSearchQuery("")
            setFilters({
              graduationYear: "",
              degree: "",
              industry: "",
              location: "",
            })
          }}
        >
          Reset Filters
        </Button>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-medium mb-4">Search Results</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAlumni.length > 0 ? (
            filteredAlumni.map((alumnus) => <AlumniCard key={alumnus.id} alumnus={alumnus} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No alumni found matching your search criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
