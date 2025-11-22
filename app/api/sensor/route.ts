import { NextResponse } from "next/server";

export async function GET() {
  // Simulate dynamic data (in a real app, fetch from sensors)
  const temperature = Math.floor(Math.random() * 30) + 15; // 15-45°C
  const humidity = Math.floor(Math.random() * 60) + 20; // 20-80%
  const co2 = Math.floor(Math.random() * 800) + 300; // 300-1100 ppm
  const pm25 = Math.floor(Math.random() * 40) + 5; // 5-45 µg/m³

  // Determine status based on thresholds
  let status: "Good" | "Moderate" | "Poor" = "Good";
  if (co2 > 800 || pm25 > 25 || temperature > 30 || humidity < 30 || humidity > 70) {
    status = "Poor";
  } else if (co2 > 600 || pm25 > 15) {
    status = "Moderate";
  }

  return NextResponse.json({
    temperature,
    humidity,
    co2,
    pm25,
    status,
  });
}