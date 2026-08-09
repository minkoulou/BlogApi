import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { useState } from "react"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import StarBurst from "@/components/bg-anim"



// Backend : https://blog-backend-3nrb.onrender.com

import { Input } from "@/components/ui/input"
import axios from "axios"

export function Signup({
  className,
  ...props
}) {

  const Navigate=useNavigate()
  
  const [Email,setEmail]=useState("")
  const [nom,setNom]=useState("")
  const [password,setPassword]=useState("")

  const hanlerMail = (e)=>{
        setEmail(e.target.value)
        console.log(e.target.value)
  }

  const hanlerNom = (e)=>{
        setNom(e.target.value)
        console.log(e.target.value)
  }

  const handlerPassword=(e)=>{
        setPassword(e.target.value)
        console.log(e.target.value)
  }
  const data={
    name:nom,
    password:password,
    email:Email
  }

  const handlerSubmit= async (e)=>{    
      try {
            e.preventDefault()
        const res= await axios.post('https://blog-backend-3nrb.onrender.com/auth/signup',data)
        console.log(res.data)
        setTimeout(() => {
          Navigate("/login")
        }, 1000);
        
   
      } catch (error) {
        console.log(error)
      }
  }


  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}  onSubmit={handlerSubmit}>

      <div className="absolute inset-0 -z-10  overflow-hidden">
          <StarBurst color="#a855f7" starCount={20} speed={10} />
        </div>

      <FieldGroup className="max-w-xl m-auto bg-blue-300/10 p-4 translate-y-[30%] rounded-2xl">
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold text-white">Create your account</h1>

        </div>
        <Field>
          <FieldLabel htmlFor="name" className="text-white">Name</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            required
            value={nom}
            className="bg-background" 
            onChange={hanlerNom}
            />
        </Field>
        <Field>
          <FieldLabel htmlFor="email" className="text-white">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            value={Email}
            onChange={hanlerMail}
            className="bg-background" />
          <FieldDescription>
            We&apos;ll use this to contact you. We will not share your email
            with anyone else.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password" className="text-white">Password</FieldLabel>
          <Input id="password" 
                 type="password" 
                 required
                 value={password}
                 onChange={handlerPassword}
                 className="bg-background"
                  />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>
       
        <Field>
          <Button>Create Account</Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                fill="currentColor" />
            </svg>
            Sign up with GitHub
          </Button>
          <FieldDescription className="px-6 text-center">
            Already have an account? <Link to={"/login"}>Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
