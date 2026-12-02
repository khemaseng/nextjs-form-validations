
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const loginData = await request.json();
    console.log("Login Data: ", loginData);

    const response = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    const responseData = await response.json();
    console.log("Login Result: ", responseData);

    // add refreshToken into cookie (browser)
    if (responseData?.refreshToken) {
      const cookieData = await cookies();
      const cookieName = "refresh_ishop_token";
      const cookieValue = responseData.refreshToken;
      cookieData.set(cookieName, cookieValue);
    }

    return NextResponse.json(responseData, { status: response.status });
  } catch (error) {
    console.log("Login route error:", error);
    return NextResponse.json(
      { message: "Internal server error during login" },
      { status: 500 }
    );
  }
}