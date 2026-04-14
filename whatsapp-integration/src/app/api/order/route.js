export async function POST(req){
    const{phone,orderId}=await req.json();

    console.log("order saved:",orderId);

    await fetch("http://localhost:3000/api/send-whatsapp",{
        method:"POST",
        headers: {
    "Content-Type": "application/json",
  },
        body:JSON.stringify({
            phone,
            message:`Your order ${orderId} has been received and is being processed. Thank you for shopping with us!`
        }),
    });

    return Response.json({success:true});
}
