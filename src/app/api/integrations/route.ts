import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    integrations: [
      {
        id: "1",
        platform: "LINKEDIN",
        name: "Company LinkedIn",
        status: "CONNECTED",
        lastSyncAt: new Date().toISOString(),
      },
      {
        id: "2",
        platform: "RESEND",
        name: "Resend Email",
        status: "CONNECTED",
        lastSyncAt: new Date().toISOString(),
      },
    ],
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const integration = {
      id: crypto.randomUUID(),
      ...body,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(integration, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create integration" },
      { status: 500 }
    );
  }
}
