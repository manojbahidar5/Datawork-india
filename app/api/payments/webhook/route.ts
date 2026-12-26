import {NextResponse} from "next/server";
import crypto from "crypto";
import {supabaseAdmin} from "@/lib/server";
export async function POST(req:Request){
 const raw=await req.text();
 const signature=req.headers.get("x-razorpay-signature")||"";
 const expected=crypto.createHmac("sha256",process.env.RAZORPAY_WEBHOOK_SECRET!).update(raw).digest("hex");
 if(!crypto.timingSafeEqual(Buffer.from(signature),Buffer.from(expected))) return NextResponse.json({error:"Invalid webhook signature"},{status:400});
 const event=JSON.parse(raw);
 if(event.event==="payment.captured"){
  const payment=event.payload.payment.entity;
  const appId=payment.notes?.applicationId;
  if(appId){const db=supabaseAdmin();await db.from("payments").update({razorpay_payment_id:payment.id,status:"paid"}).eq("razorpay_order_id",payment.order_id);await db.from("operator_applications").update({payment_status:"paid"}).eq("id",appId);}
 }
 return NextResponse.json({received:true});
}
