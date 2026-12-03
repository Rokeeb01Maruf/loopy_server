import * as z from "zod"

export const signupSchema = z.object({
    username : z.string().max(50),
    email : z.email().max(255),
    password : z.string().max(255)
})

export const signinSchema = z.object({
    email : z.email().max(255),
    password : z.string().max(255)
})