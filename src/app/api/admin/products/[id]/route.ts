import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  await prisma.product.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  const body = await req.json();
  const { prices, ...productData } = body;

  const product = await prisma.product.update({
    where: { id: params.id },
    data: {
      ...productData,
      ...(prices && {
        prices: {
          deleteMany: {},
          create: Object.entries(prices).map(([priceGroup, price]) => ({
            priceGroup,
            price: price as number,
          })),
        },
      }),
    },
    include: { prices: true, category: true },
  });

  return NextResponse.json(product);
}
