import Router from "express"
import { signUpMiddleware, signInMiddleware } from "../middlewares/auth.middleware.js"
import { signUpController, signInController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)
router.post("/signin", signInMiddleware, signInController)

export default router