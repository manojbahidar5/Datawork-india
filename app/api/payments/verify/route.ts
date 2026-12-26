import {NextResponse} from "next/server";
import crypto from "crypto";
import {supabaseAdmin} from "@/lib/server";
export async function POST(req:Request){
 try{
  const {razorpay_order_id,razorpay_payment_id,razorpay_signature,applicationId}=await req.json();
  const expected=crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET!).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  if(expected!==razorpay_signature) return NextResponse.json({error:"Invalid payment signature"},{status:400});
  const db=supabaseAdmin();
  await db.from("payments").update({razorpay_payment_id,status:"paid"}).eq("razorpay_order_id",razorpay_order_id);
  await db.from("operator_applications").update({payment_status:"paid"}).eq("id",applicationId);
  return NextResponse.json({verified:true});
 }catch(e:any){return NextResponse.json({error:e.message||"Verification failed"},{status:500});}
}
