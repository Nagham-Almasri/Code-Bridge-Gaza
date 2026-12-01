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
          const data = await fetch(`${process.env.API}auth/login`, {
            method: "post",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: { "Content-type": "application/json" },
          });
          const payload = await data.json();
          
          

          if (!data?.ok) {
            return null;
          } else {
            const { sub } = jwtDecode(payload?.accessToken);

            return {
              id: sub,
              token: payload?.accessToken,
              message: payload?.message,
              role : payload?.role
            };
          }
        } catch (error) {
          console.log('login error', error);
          throw new Error(error.message);
          
          
        }
      },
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
 console.log(token , 'token jwt');
 console.log(user , 'user callback');
    return token;
  },

  async session({ token, session }) {
    if (token) {
      session.user.name = token.name;
      session.user.id = token.userId;
      session.user.role = token.role;
   
    }
    console.log(token , 'tokenn');
    console.log(session , 'sessionnn');
    

    return session;
  },
},
};
export default nextAuthConfig;
