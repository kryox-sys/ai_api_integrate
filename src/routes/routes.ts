import express from "express";
import { createEnergyUsage, getAIResponseController } from "../controllers/OptimizeEnergyController.js";
const router = express.Router()

router.route("/optimize-energy").post(createEnergyUsage)
router.route("/ai").post(getAIResponseController)

export {router}