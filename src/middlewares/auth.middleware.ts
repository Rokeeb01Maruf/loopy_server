import type{ Request, Response, NextFunction } from "express"
import { signupSchema } from "../../utils/zod.js"

export const signUpMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body
    const is_valid = signupSchema.safeParse(data)
    if (!is_valid.success) return res.status(400).json(
        {
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        }
    )

    next()
}