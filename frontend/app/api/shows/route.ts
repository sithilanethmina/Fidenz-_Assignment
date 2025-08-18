import { NextResponse } from "next/server";
import { auth0 } from "@/lib/auth0";
import { Session } from "@/app/types/auth0";

export const GET = async (): Promise<NextResponse> => {
  try {
    const session: Session | null = await auth0.getSession();
    if (!session) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const res = new NextResponse();
    const { token: accessToken }: { token: string } =
      await auth0.getAccessToken();
    const api_url = process.env.NEXT_PUBLIC_SHOWS_API_URL;
    const response = await fetch(`${api_url}/api/shows`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch shows: ${response.statusText}`);
    }

    const shows = await response.json();

    return NextResponse.json(shows, res);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
};
