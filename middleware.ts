import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request:NextRequest){if(!request.nextUrl.pathname.startsWith("/admin")||request.nextUrl.pathname==="/admin/login")return NextResponse.next();const response=NextResponse.next();const supabase=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL||"",process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||"",{cookies:{getAll(){return request.cookies.getAll()},setAll(cookiesToSet){cookiesToSet.forEach(({name,value,options})=>response.cookies.set(name,value,options))}}});const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.redirect(new URL("/admin/login",request.url));const {data:profile}=await supabase.from("profiles").select("active,role").eq("id",user.id).maybeSingle();if(!profile?.active)return NextResponse.redirect(new URL("/admin/login",request.url));return response}
export const config={matcher:["/admin/:path*"]};
