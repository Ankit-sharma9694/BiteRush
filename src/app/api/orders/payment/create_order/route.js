import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
 console.log(razorpay);
export async function POST(req) {
  try {
    const { amount } = await req.json(); // amount in rupees

    const order = await razorpay.orders.create({
      amount:   amount * 100, // convert to paise
      currency: "INR",
      receipt:  `receipt_${Date.now()}`,
    });

    return NextResponse.json({ success: true, order });
  } catch (err) {
    console.error("Razorpay order error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}