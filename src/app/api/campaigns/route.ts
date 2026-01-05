import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    campaigns: [
      {
        id: "1",
        name: "Summer Sale 2024",
        type: "EMAIL",
        status: "ACTIVE",
        budget: 5000,
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Product Launch",
        type: "MULTI_CHANNEL",
        status: "SCHEDULED",
        budget: 15000,
        createdAt: new Date().toISOString(),
      },
    ],
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const campaign = {
      id: crypto.randomUUID(),
      ...body,
      status: "DRAFT",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(campaign, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create campaign" },
      { status: 500 }
    );
  }
}
