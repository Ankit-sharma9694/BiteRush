export async function GET(req) {
  await connectDB();
//   const Listings = await NewListing.find().sort({ createdAt: -1 }).lean();
 const  t={}
  return NextResponse.json({ success: true, t  });
}