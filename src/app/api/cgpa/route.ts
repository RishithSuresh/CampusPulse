import { NextResponse } from "next/server";
import { calculateCgpa, type CourseInput } from "@/lib/cgpa";

type RequestBody = {
  courses?: CourseInput[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;

    if (!Array.isArray(body.courses)) {
      return NextResponse.json(
        { error: "Request must include a courses array." },
        { status: 400 },
      );
    }

    const result = calculateCgpa(body.courses);

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to calculate CGPA.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}