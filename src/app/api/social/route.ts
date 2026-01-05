import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    posts: [
      {
        id: "1",
        content: "Exciting new feature announcement!",
        platforms: ["LINKEDIN", "TWITTER"],
        status: "PUBLISHED",
        publishedAt: new Date().toISOString(),
        engagement: { likes: 245, comments: 32, shares: 18 },
      },
    ],
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const socialPost = {
      id: crypto.randomUUID(),
      ...body,
      status: "DRAFT",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(socialPost, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create social post" },
      { status: 500 }
    );
  }
}
