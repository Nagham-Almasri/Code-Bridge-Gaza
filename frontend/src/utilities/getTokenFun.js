import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getTokenFun(){
    const cookie = await cookies()
    // next-auth adds the __Secure- prefix only on https, so check both names
    // (a production build on http://localhost uses the plain one).
    const nextAuthToken =
      cookie.get('__Secure-next-auth.session-token')?.value ??
      cookie.get('next-auth.session-token')?.value
    const decodedCookie= await decode({
        secret:process.env.NEXTAUTH_SECRET,
        token:nextAuthToken
    })
    
   

    return  decodedCookie?.accessToken
}