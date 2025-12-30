import { NextResponse } from "next/server";
// import createUser from "@/controllers/user.controller";
import createUser from "../../controllers/user.controller";

export async function POST(req: Request) {
  try {
    // Read request body
    const body = await req.json();

    // Create user
    const user = await createUser(body);

    // Success response
    return NextResponse.json(
      {
        message: "User created successfully",
        user,
      },
      { status: 201 }
    );
  } catch (error: any) {
    // Error response
    return NextResponse.json(
      {
        error: error.message || "Something went wrong",
      },
      { status: 400 }
    );
  }
}
