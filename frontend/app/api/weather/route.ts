import { NextResponse } from "next/server";
import { auth0 } from "@/lib/auth0";

export const GET = async (): Promise<NextResponse> => {
  try {
    const session: any = await auth0.getSession();

    if (!session) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const res = new NextResponse();
    const { token: accessToken }: { token: string } =
      await auth0.getAccessToken();
    const api_url = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${api_url}/api/weather`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch weather: ${response.statusText}`);
    }

    const weather = await response.json();

    return NextResponse.json(weather, res);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
};
