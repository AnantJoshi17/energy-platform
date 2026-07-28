import type { NextAuthOptions } from "next-auth";
import connectDB from "@/lib/mongodb";
import Google from "next-auth/providers/google";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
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

    callbacks: {
        async signIn({user, account}){
            if(account?.provider === "google"){
                await connectDB();
                const existingUser = await User.findOne({ email: user.email });
                if (!existingUser) {
                    const newUser = await User.create({
                        name: user.name,
                        email: user.email,
                        role: "PENDING"
                    });

                    user.id = newUser._id.toString();
                } else {
                    user.id = existingUser._id.toString();
                }
            }
            return true;
        },

        async jwt({token , user}){
            if(user){
                token.id = user.id;
                token.role = user.role;
            }
            
            if (!token.role || token.role === "PENDING") {
                await connectDB();
                const dbUser = await User.findOne({ email: token.email });
                if (dbUser) {
                    token.id = dbUser._id.toString();
                    token.role = dbUser.role || "PENDING";
                }
            }
            return token;
        },

        session({session , token}){
            if(session.user){
                session.user.id = token.id as string;
                session.user.role = token.role as string;
            }
            return session;
        }
    },

    pages: {
        signIn: "/auth/signin",
        error: "/auth/signin"
    },

    session: { strategy: "jwt" },

    secret: process.env.NEXT_SECRET
};