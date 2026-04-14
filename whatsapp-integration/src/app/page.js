"use client";

import { useState } from "react";

export default function Home() {
  const[phone,setPhone]=useState("");

  const placeOrder=async()=>{

    await fetch("/api/order",{
      method:"POST",
      body:JSON.stringify({
        phone,
        orderId:"ORD123",
      }),
    });

    alert("Order placed! You should receive a WhatsApp message shortly.");
  };

  return (
    <div >
      <input 
      placeholder="Phone with country code"
      onChange={(e)=>setPhone(e.target.value)}/>

      <button onClick={placeOrder}>Place order</button>
    </div>

  );
}
