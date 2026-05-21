import { prisma } from "@repo/db";
import { NextResponse } from "next/server";

export async function GET (){
    try{
        const res = await prisma.user.create({
            data:{
                name:"wdsf",
                email:"daf",
                password:"Daf"
            }
        }) 
        return NextResponse.json({
            msg:res
        })

    }catch(e){
        return NextResponse.json({
            e
        })
    }
}