import AuctionRoom from "@/components/auctionroom";
import connectDB from "@/lib/mongodb"; 
import Auction from "@/models/Auction";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../auth"; // <-- We must import your config here!
import { redirect } from "next/navigation";

export default async function AuctionPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Check authentication using your specific authOptions!
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    // If they aren't logged in, send them directly to your custom sign-in page
    redirect("/signin"); 
  }

  // 2. Unwrap the params Promise (Required in Next.js 15+)
  const resolvedParams = await params;

  // 3. Connect to the database
  await connectDB();

  // 4. Fetch the real auction data using the ID from the URL
  const auction = await Auction.findById(resolvedParams.id);

  if (!auction) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-red-500">Auction not found!</h1>
      </div>
    );
  }

  // 5. Use the REAL logged-in user's email or ID
  const realUserId = session.user.email as string;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-center text-3xl font-bold mb-6">{auction.title}</h1>
      
      {/* Pass the REAL database values to the client component */}
      <AuctionRoom 
        auctionId={auction._id.toString()} 
        basePrice={auction.basePrice} 
        initialStatus={auction.status} 
        currentUserId={realUserId} 
        startTime={auction.startTime.toISOString()}
        endTime={auction.endTime.toISOString()}
      />
    </div>
  );
}