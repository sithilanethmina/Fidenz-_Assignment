import { NextResponse } from "next/server";
import { auth0 } from "@/lib/auth0";

export const GET = async (): Promise<NextResponse> => {
  try {
    const session = await auth0.getSession();

    if (!session) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { token: accessToken } = await auth0.getAccessToken();

    return NextResponse.json({ accessToken });
  } catch (error: unknown) {
    console.error("Token fetch error:", error);
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
};
