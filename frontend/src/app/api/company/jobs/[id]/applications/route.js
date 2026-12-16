import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function GET(request,{ params }){
   const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET,})
   
     const { id } = await params;
   if (!token?.accessToken) {
    return NextResponse.json(
      { message: "Please login first" },
      { status: 401 }
    );
  }
  
  

   const data = await fetch(`${process.env.API}application/company/me/jobs/${id}` , {
    headers:{
        Authorization:`COMPANY ${token.accessToken}`, 
    }
})
const payload = await data.json()
if(!data?.ok){
  return NextResponse.json(payload, {
    status: data.status,
  });
}



return NextResponse.json(payload);

}