"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "Jan",
    total: 45,
  },
  {
    name: "Feb",
    total: 32,
  },
  {
    name: "Mar",
    total: 67,
  },
  {
    name: "Apr",
    total: 89,
  },
  {
    name: "May",
    total: 76,
  },
  {
    name: "Jun",
    total: 120,
  },
  {
    name: "Jul",
    total: 105,
  },
  {
    name: "Aug",
    total: 95,
  },
  {
    name: "Sep",
    total: 132,
  },
  {
    name: "Oct",
    total: 87,
  },
  {
    name: "Nov",
    total: 54,
  },
  {
    name: "Dec",
    total: 72,
  },
]

export function Overview() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
        <Bar dataKey="total" fill="#9333ea" radius={[4, 4, 0, 0]} className="fill-primary" />
      </BarChart>
    </ResponsiveContainer>
  )
}
