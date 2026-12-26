"use client";
import {useState} from "react";
import {supabaseBrowser} from "@/lib/supabase";

const services=["Basic Data Entry","Excel Data Entry","Tally Data Entry - Online","Tally Data Entry - On-site","PDF to Word","PDF to Excel","Hindi / English Typing","Data Cleaning","Documentation"];
export default function Home(){
 const [tab,setTab]=useState("customer"),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
 const [customer,setCustomer]=useState({name:"",phone:"",email:"",service:services[0],quantity:"",city:"",details:""});
 const [operator,setOperator]=useState({name:"",phone:"",email:"",city:"",skill:"Excel Data Entry",experience:"Fresher",mode:"Online / Remote",plan:"monthly",intro:""});
 const [login,setLogin]=useState({email:"",password:""});
 const db=supabaseBrowser();
 async function requestWork(e:any){e.preventDefault();setBusy(true);setMsg("");const {error}=await db.from("service_requests").insert({...customer,status:"new"});setBusy(false);setMsg(error?"Request submit nahi hua: "+error.message:"आपकी सेवा रिक्वेस्ट दर्ज हो गई है। हमारी टीम आपसे संपर्क करेगी।");}
 async function apply(e:any){e.preventDefault();setBusy(true);setMsg("");const {data,error}=await db.from("operator_applications").insert({...operator,plan:operator.plan,application_status:"pending",payment_status:"unpaid"}).select("id").single();setBusy(false);if(error){setMsg("Application submit nahi hua: "+error.message);return;}setMsg("आवेदन दर्ज हो गया। Membership payment और skill verification के बाद activation होगा। Application ID: "+data.id);}
 async function signIn(e:any){e.preventDefault();setBusy(true);const {error}=await db.auth.signInWithPassword(login);setBusy(false);setMsg(error?"Login error: "+error.message:"Login सफल। Dashboard सुविधा आपके account role के अनुसार उपलब्ध होगी।");}
 return <main className="wrap">
  <div className="nav"><div className="brand">DW DataWork India</div><div className="tabs"><a href="#services">Services</a><a href="#plans">Membership</a><a href="#request">Customer</a><a href="#join">Operator</a><a href="#login">Login</a></div></div>
  <section className="hero"><span className="pill">PAN INDIA SERVICE NETWORK</span><h1>आपका काम, हमारी कुशल ऑपरेटर टीम</h1><p>Excel, Basic Data Entry, Tally, PDF Conversion और Hindi/English Typing के लिए एक भरोसेमंद प्लेटफॉर्म। ग्राहक काम भेजें और Admin उपयुक्त ऑपरेटर नियुक्त करे।</p><a className="btn alt" href="#request">काम बुक करें</a>　<a className="btn" href="#join">ऑपरेटर बनें</a></section>
  <section id="services" className="section"><h2>हमारी सेवाएँ</h2><div className="grid">{services.map(s=><div className="card" key={s}><h3>{s}</h3><p className="muted">काम की मात्रा, फॉर्मेट और समय सीमा देखकर अंतिम कीमत तय होगी।</p></div>)}</div></section>
  <section id="plans" className="section"><h2>Operator Membership</h2><div className="grid">
   <div className="card"><span className="pill">BASIC</span><div className="price">₹199 <small>/ माह</small></div><p>केवल Excel Data Entry और Basic Data Entry के कामों के लिए पात्रता।</p><p className="muted">हर महीने मैन्युअल Renewal।</p></div>
   <div className="card"><span className="pill">PROFESSIONAL</span><div className="price">₹499 <small>एक बार</small></div><p>सभी सेवा श्रेणियों के कामों के लिए पात्रता—Tally, PDF, Typing, Data Cleaning और Documentation सहित।</p><p className="muted">सभी काम Skill Verification और Admin Approval के अधीन।</p></div>
  </div><div className="notice">Membership लेने से काम या आय की गारंटी नहीं मिलती। ₹199 प्लान में अन्य सेवाओं के काम उपलब्ध नहीं होंगे। Payment confirmation, profile verification और Admin approval के बाद ही account सक्रिय होगा।</div></section>
  <section id="request" className="section card"><h2>ग्राहक: काम की रिक्वेस्ट भेजें</h2><form onSubmit={requestWork}>
   <label>नाम / Business Name</label><input required value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})}/>
   <label>मोबाइल</label><input required value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})}/>
   <label>Email (वैकल्पिक)</label><input type="email" value={customer.email} onChange={e=>setCustomer({...customer,email:e.target.value})}/>
   <label>सेवा</label><select value={customer.service} onChange={e=>setCustomer({...customer,service:e.target.value})}>{services.map(s=><option key={s}>{s}</option>)}</select>
   <label>काम की मात्रा</label><input value={customer.quantity} onChange={e=>setCustomer({...customer,quantity:e.target.value})}/>
   <label>शहर / राज्य</label><input required value={customer.city} onChange={e=>setCustomer({...customer,city:e.target.value})}/>
   <label>काम का विवरण</label><textarea required rows={4} value={customer.details} onChange={e=>setCustomer({...customer,details:e.target.value})}/>
   <button className="btn" disabled={busy}>{busy?"भेज रहे हैं…":"Service Request भेजें"}</button>
  </form></section>
  <section id="join" className="section card"><h2>ऑपरेटर रजिस्ट्रेशन</h2><form onSubmit={apply}>
   <label>पूरा नाम</label><input required value={operator.name} onChange={e=>setOperator({...operator,name:e.target.value})}/>
   <label>मोबाइल</label><input required value={operator.phone} onChange={e=>setOperator({...operator,phone:e.target.value})}/>
   <label>Email</label><input type="email" required value={operator.email} onChange={e=>setOperator({...operator,email:e.target.value})}/>
   <label>शहर / राज्य</label><input required value={operator.city} onChange={e=>setOperator({...operator,city:e.target.value})}/>
   <label>मुख्य Skill</label><select value={operator.skill} onChange={e=>setOperator({...operator,skill:e.target.value})}>{services.map(s=><option key={s}>{s}</option>)}</select>
   <label>अनुभव</label><select value={operator.experience} onChange={e=>setOperator({...operator,experience:e.target.value})}>{["Fresher","Less than 1 year","1–3 years","3+ years"].map(s=><option key={s}>{s}</option>)}</select>
   <label>काम का तरीका</label><select value={operator.mode} onChange={e=>setOperator({...operator,mode:e.target.value})}>{["Online / Remote","On-site","Both"].map(s=><option key={s}>{s}</option>)}</select>
   <label>Membership Plan</label><select value={operator.plan} onChange={e=>setOperator({...operator,plan:e.target.value})}><option value="monthly">₹199 Monthly – Excel + Basic Entry only</option><option value="professional">₹499 One-time – All categories</option></select>
   <label>अपने बारे में</label><textarea rows={3} value={operator.intro} onChange={e=>setOperator({...operator,intro:e.target.value})}/>
   <button className="btn" disabled={busy}>{busy?"भेज रहे हैं…":"आवेदन जमा करें"}</button>
  </form></section>
  <section id="login" className="section card"><h2>Customer / Operator Login</h2><p className="muted">पहले Admin द्वारा बनाया/स्वीकृत account ही login कर पाएगा।</p><form onSubmit={signIn}><label>Email</label><input type="email" required value={login.email} onChange={e=>setLogin({...login,email:e.target.value})}/><label>Password</label><input type="password" required value={login.password} onChange={e=>setLogin({...login,password:e.target.value})}/><button className="btn" disabled={busy}>Login</button></form></section>
  {msg&&<div className="notice ok" role="status">{msg}</div>}
  <footer className="footer">© 2026 DataWork India. Privacy Policy, Terms, Refund Policy और business contact details launch से पहले जोड़ें।<br/>Membership job/income guarantee नहीं है। Customer rates और project scope की पुष्टि Admin करेगा।</footer>
 </main>
}
