import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import ClientLandingPage from "./ClientLandingPage";
import { redirect } from "next/navigation";

// Force Next.js to always fetch fresh data for this page (no caching)
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <ClientLandingPage />;
  }

  redirect("/dashboard");
}