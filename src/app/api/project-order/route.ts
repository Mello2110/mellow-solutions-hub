import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminSession } from "@/lib/admin-auth";
import {
  getProjectOrder,
  saveProjectOrder,
} from "@/lib/project-order-store";

const UpdateProjectOrderSchema = z.object({
  projectOrder: z.array(z.string().min(1)).min(1),
});

export async function GET() {
  const projectOrder = await getProjectOrder();
  return NextResponse.json(
    { projectOrder },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = UpdateProjectOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Expected { projectOrder: string[] }." },
      { status: 400 }
    );
  }

  try {
    const projectOrder = await saveProjectOrder(parsed.data.projectOrder);
    revalidatePath("/");
    return NextResponse.json({ projectOrder });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save project order.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
