import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/cloudflare";
import { orders, userSavedProducts } from "@/db/schema";

export async function POST(req: NextRequest) {
  try {
    let body;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request: JSON body is malformed or empty." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "product_id and product_name are required" },
        { status: 400 }
      );
    }

    const { product_id, product_name, price, image_url, is_cart, action_type } = body;

    if (
      typeof product_id !== "string" ||
      !product_id.trim() ||
      typeof product_name !== "string" ||
      !product_name.trim()
    ) {
      return NextResponse.json(
        { error: "product_id and product_name are required" },
        { status: 400 }
      );
    }

    if (typeof price !== "number" || Number.isNaN(price)) {
      return NextResponse.json(
        { error: "price must be a valid number" },
        { status: 400 }
      );
    }

    if (typeof image_url !== "string" || !image_url.trim()) {
      return NextResponse.json(
        { error: "image_url is required" },
        { status: 400 }
      );
    }

    if (typeof is_cart !== "boolean") {
      return NextResponse.json(
        { error: "is_cart must be a boolean" },
        { status: 400 }
      );
    }

    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized: Please log in to perform this action." },
        { status: 401 }
      );
    }

    const db = await getDb();
    const now = new Date().toISOString();

    if (action_type === "buy") {
      const id = crypto.randomUUID();
      const product = JSON.stringify({
        id: product_id,
        name: product_name,
        price,
        image_url,
      });
      const paymentMethod = "Quick Buy (Swipe)";
      const status = "completed";
      await db
        .insert(orders)
        .values({ id, userId: user.id, product, paymentMethod, status, createdAt: now, updatedAt: now })
        .run();
      return NextResponse.json({
        success: true,
        data: {
          id,
          user_id: user.id,
          product: { id: product_id, name: product_name, price, image_url },
          payment_method: paymentMethod,
          status,
          created_at: now,
        },
      });
    }

    const existing = await db
      .select()
      .from(userSavedProducts)
      .where(and(eq(userSavedProducts.userId, user.id), eq(userSavedProducts.productId, product_id)))
      .get();

    const rowId = existing?.id || crypto.randomUUID();
    if (existing) {
      await db
        .update(userSavedProducts)
        .set({ productName: product_name, price, imageUrl: image_url, isCart: is_cart, updatedAt: now })
        .where(eq(userSavedProducts.id, existing.id))
        .run();
    } else {
      await db
        .insert(userSavedProducts)
        .values({
          id: rowId,
          userId: user.id,
          productId: product_id,
          productName: product_name,
          price,
          imageUrl: image_url,
          isCart: is_cart,
          createdAt: now,
          updatedAt: now,
        })
        .run();
    }

    return NextResponse.json({
      success: true,
      data: {
        id: rowId,
        user_id: user.id,
        product_id,
        product_name,
        price,
        image_url,
        is_cart,
        created_at: existing?.createdAt || now,
        updated_at: now,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
