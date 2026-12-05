import React from "react";
import { HomeClient } from "@/components/HomeClient";
import { getFlagshipIds } from "@/lib/flagship-store";
import { getProjectOrder } from "@/lib/project-order-store";
import { verifyAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [flagshipIds, projectOrder, isAdmin] = await Promise.all([
    getFlagshipIds(),
    getProjectOrder(),
    verifyAdminSession(),
  ]);

  return (
    <HomeClient
      initialFlagshipIds={flagshipIds}
      initialProjectOrder={projectOrder}
      initialIsAdmin={isAdmin}
    />
  );
}
