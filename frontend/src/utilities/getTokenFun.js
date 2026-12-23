import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

async function decodeSessionCookie() {
    const cookie = await cookies()
    // next-auth adds the __Secure- prefix only on https, so check both names
    // (a production build on http://localhost uses the plain one).
    const nextAuthToken =
      cookie.get('__Secure-next-auth.session-token')?.value ??
      cookie.get('next-auth.session-token')?.value
    return decode({
        secret:process.env.NEXTAUTH_SECRET,
        token:nextAuthToken
    })
}

export async function getTokenFun(){
    const decodedCookie = await decodeSessionCookie()
    return decodedCookie?.accessToken
}

// The signed-in account type: USER, COMPANY or ADMIN.
export async function getRoleFun(){
    const decodedCookie = await decodeSessionCookie()
    return decodedCookie?.role
}
