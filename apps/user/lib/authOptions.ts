import Credentials from "next-auth/providers/credentials";
import {prisma} from '@repo/db' 

export const authOptions = {
    providers:[
        Credentials({
            name : "Credentials",
            credentials:{
                name : {label:"name",type:"text",email:"username"},
                email : {label:"email",type:"text",placeholder:"email"},
                password : {label:"password",type:"password",placeholder:"password"}
            },

            async authorize(credentials:any){
                const res = await prisma.user.create({
                    data:{
                        name: credentials.name,
                        email: credentials.email,
                        password:credentials.password
                    }
                })

                // console.log("res "+res)
                if(!res || !res.id) return null;
                
                return {
                    id:res.id+"" || "",
                    name:res.name,
                    email:res.email,
                };
            }

        })
    ],
    secret:process.env.NEXTAUTH_SECRET,
    callbacks:{
        jwt:async({user,token}:any)=>{
            if(user) token.uid = user.id
            return token;
        },
        session:async({session,token,user}:any)=>{
            // console.log("token "+token);
            if(session.user) session.user.id = token.uid
            return session
        }
    }
}
