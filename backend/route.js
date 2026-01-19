import express from "express"
import { openAIController } from "./controller.js"

const router = express.Router()

router.post("/send-message",openAIController)

export default router