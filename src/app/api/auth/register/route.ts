import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const registerData = await request.json();
    console.log("Register Data: ", registerData);

    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      }
    );

    const responseData = await response.json();
    return NextResponse.json(responseData, { status: response.status });
  } catch (error) {
    console.log("Register route error:", error);
    return NextResponse.json(
      { message: "Internal server error during registration" },
      { status: 500 }
    );
  }
}