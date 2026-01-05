import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    emailCampaigns: [
      {
        id: "1",
        name: "Welcome Series",
        subject: "Welcome to CampaignHub!",
        status: "SENT",
        sentAt: new Date().toISOString(),
        openRate: 45.2,
        clickRate: 12.8,
      },
    ],
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const emailCampaign = {
      id: crypto.randomUUID(),
      ...body,
      status: "DRAFT",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(emailCampaign, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create email campaign" },
      { status: 500 }
    );
  }
}
