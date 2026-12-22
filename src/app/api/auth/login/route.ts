import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
export async function POST(request:Request){const {email,password}=await request.json();try{const supabase=createSupabaseAdmin();const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error||!data.session)return NextResponse.json({error:"Invalid credentials"},{status:401});return NextResponse.json({session:data.session});}catch{return NextResponse.json({error:"Authentication is not configured"},{status:503});}}
