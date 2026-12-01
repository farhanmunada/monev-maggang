import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, isHttpsRequest } from "@/lib/auth";

export async function POST(request) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
  return response;
}
