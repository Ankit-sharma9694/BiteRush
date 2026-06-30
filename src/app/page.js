import FoodList from "@/components/FoodList/page";
import { connectDB } from "@/lib/db/connect";
import NewListing from "@/models/NewListing";
async function getFoodData() {
  await connectDB();
  const Listings = await NewListing.find().sort({ createdAt: -1 }).lean();
  return { success: true, Listings: JSON.parse(JSON.stringify(Listings)) };
}
export default async function Home() {
  const foodData = await getFoodData();
  return <FoodList initialData={foodData} />;
}