import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/User";
import bcrypt from "bcryptjs";


export async function POST(req : NextRequest) {
    try {
        await connectDB();
        const { name, email, password } = await req.json();

        //Checking if user already exsists or not

        const exsistingUser = await User.findOne({ email });

        if(exsistingUser){
            return NextResponse.json(
                { message : "Email already exsists. Please login instead." },
                {status : 400}
            );
        }

        //Checking password length

        if(password.length < 8){
            return NextResponse.json(
                {message : "Password must be at least 8 characters long."},
                {status : 400}
            )
        }

        //Hasing the password

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            password : hashedPassword,
            email : email.toLowerCase()
        });

        return NextResponse.json(
            newUser,
            { status : 200 }
        );

    } catch (err){
        return NextResponse.json(
            { message : "An error occurred while signing up the user." },
            { status : 500 }
        );
    }
}