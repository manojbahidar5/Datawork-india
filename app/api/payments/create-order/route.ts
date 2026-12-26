import {NextResponse} from "next/server";
import Razorpay from "razorpay";
import {supabaseAdmin} from "@/lib/server";
export async function POST(req:Request){
 try{
  const {applicationId,plan}=await req.json();
  const amount=plan==="monthly"?19900:49900;
  if(!applicationId||!["monthly","professional"].includes(plan)) return NextResponse.json({error:"Invalid request"},{status:400});
  const db=supabaseAdmin();
  const {data:app,error}=await db.from("operator_applications").select("id,payment_status").eq("id",applicationId).single();
  if(error||!app) return NextResponse.json({error:"Application not found"},{status:404});
  if(app.payment_status==="paid") return NextResponse.json({error:"Already paid"},{status:409});
  const rz=new Razorpay({key_id:process.env.RAZORPAY_KEY_ID!,key_secret:process.env.RAZORPAY_KEY_SECRET!});
  const order=await rz.orders.create({amount,currency:"INR",receipt:applicationId,notes:{applicationId,plan}});
  await db.from("payments").insert({application_id:applicationId,plan,amount_paise:amount,razorpay_order_id:order.id,status:"created"});
  return NextResponse.json({orderId:order.id,amount:order.amount,currency:order.currency,keyId:process.env.RAZORPAY_KEY_ID});
 }catch(e:any){return NextResponse.json({error:e.message||"Payment error"},{status:500});}
}
