import NextAuth from "next-auth";
import connectDB from "@/lib/mongodb";
import Google from "next-auth/providers/google";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },        
            async authorize(credentials) {
                await connectDB();
                const email = credentials?.email as string;
                const password = credentials?.password as string;

                const user = await User.findOne({ email });

                // User does not exist
                if (!user) {
                    return null;
                }

                // Check the database document to see if they registered via Google
                if (!user.password) {
                    throw new Error("Please sign in with Google");
                }

                // Check if password is correct
                const isMatch = await bcrypt.compare(password, user.password);

                if (!isMatch) {
                    throw new Error("Invalid credentials");
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role || "PENDING",
                };
            } 
        }), 

        Google({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || ""
        })
    ],

    callbacks: {},

    pages: {
        signIn: "/auth/signin",
        error: "/auth/signin"
    },

    session: { strategy: "jwt" },

    secret: process.env.NEXT_SECRET
});