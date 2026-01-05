import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    contacts: [
      {
        id: "1",
        email: "john@example.com",
        firstName: "John",
        lastName: "Doe",
        status: "ACTIVE",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        email: "jane@example.com",
        firstName: "Jane",
        lastName: "Smith",
        status: "ACTIVE",
        createdAt: new Date().toISOString(),
      },
    ],
    total: 2,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const contact = {
      id: crypto.randomUUID(),
      ...body,
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(contact, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create contact" },
      { status: 500 }
    );
  }
}
