"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

// In a real application, you would use a proper authentication library
// and connect to a database to store and validate user credentials

// Mock user database
const users = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    // In a real app, this would be hashed
    password: "password123",
    college: "University of Example",
    graduationYear: "2018",
    degree: "bachelor",
  },
]

export async function loginUser(formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Validate inputs
  if (!email || !password) {
    return { success: false, error: "Email and password are required" }
  }

  // Find user
  const user = users.find((u) => u.email === email)

  // Check if user exists and password matches
  if (!user || user.password !== password) {
    return { success: false, error: "Invalid email or password" }
  }

  // Set authentication cookie
  const session = {
    id: user.id,
    email: user.email,
    name: `${user.firstName} ${user.lastName}`,
  }

  // In a real app, you would encrypt this data
  cookies().set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  })

  return { success: true }
}

export async function registerUser(formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const firstName = formData.get("firstName") as string
  const lastName = formData.get("lastName") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string
  const college = formData.get("college") as string
  const graduationYear = formData.get("graduationYear") as string
  const degree = formData.get("degree") as string

  // Validate inputs
  if (!firstName || !lastName || !email || !password) {
    return { success: false, error: "All fields are required" }
  }

  if (password !== confirmPassword) {
    return { success: false, error: "Passwords do not match" }
  }

  // Check if user already exists
  if (users.some((u) => u.email === email)) {
    return { success: false, error: "Email already registered" }
  }

  // Create new user
  const newUser = {
    id: (users.length + 1).toString(),
    firstName,
    lastName,
    email,
    password, // In a real app, this would be hashed
    college,
    graduationYear,
    degree,
  }

  // Add to mock database
  users.push(newUser)

  // Set authentication cookie
  const session = {
    id: newUser.id,
    email: newUser.email,
    name: `${newUser.firstName} ${newUser.lastName}`,
  }

  // In a real app, you would encrypt this data
  cookies().set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  })

  return { success: true }
}

export async function logoutUser() {
  cookies().delete("session")
  redirect("/login")
}
