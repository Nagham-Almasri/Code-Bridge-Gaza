import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
const nextAuthConfig = {
   secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: {},
        password: {},
      },

  async authorize(credentials) {
  try {
    const response = await fetch(`${process.env.API}auth/login`, {
      method: "POST",
      body: JSON.stringify({
        email: credentials?.email,
        password: credentials?.password,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const contentType = response.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      const responseText = await response.text();
      console.error("Login API returned non-JSON:", response.status, responseText);
      throw new Error("Invalid response from server");
    }

    const payload = await response.json();
 

    if (!response.ok || !payload?.accessToken) {
      console.error("Login failed:", payload);

      // Right password but the email was never confirmed: tell the login
      // page so it can send the person to the verify page.
      if (response.status === 403 && /confirm your email/i.test(payload?.message || "")) {
        throw new Error("EMAIL_NOT_VERIFIED");
      }

      return null;
    }

    const { sub } = jwtDecode(payload.accessToken);

    return {
      id: sub,
      token: payload.accessToken,
      message: payload.message,
      role: payload.role,
      name: payload.name,
    };
  } catch (error) {
    console.error("Authorize error:", error);
    throw error;
  }
}
    }),
  ],

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.accessToken = user.token;
      token.userId = user.id;
      token.role = user.role;
    }
 
    return token;
  },

  async session({ token, session }) {
    if (token) {
      session.user.id = token.userId;
      session.user.role = token.role;
   
    }
 
    

    return session;
  },
},
};
export default nextAuthConfig;
