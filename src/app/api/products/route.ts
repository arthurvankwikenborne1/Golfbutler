import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;

  const products = await prisma.product.findMany({
    where: { active: true },
    include: {
      category: true,
      customerPrices: userId ? { where: { userId } } : false,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}
