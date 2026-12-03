import Router from "express"
import { signUpMiddleware } from "../middlewares/auth.middleware.js"
import { signUpController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)

export default router