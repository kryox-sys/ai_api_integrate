import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { asyncHandler } from "../utils/AsyncHandler.js";
import { EnergyUsage } from "../schema/energySchema.js";
import type { NextFunction, Request, Response } from "express";
import { dbConnect } from "../utils/dbConnect.js";
import { getAIReply } from "../utils/GroqAI.js";

const createEnergyUsage = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {

    await dbConnect()

    const { scenario_id, operator_notes, hours, battery } = req.body;

    if (!scenario_id) {
        throw new ApiError(401, "scenario_id is required")
    }
    if (!operator_notes) {
        throw new ApiError(401, "operator_notes is required")
    }
    if (!hours) {
        throw new ApiError(401, "hours is required")
    }
    if (!battery) {
        throw new ApiError(401, "battery is required")
    }

    const newEnergyUsage = await EnergyUsage.create({
        scenario_id: scenario_id,
        operator_notes: operator_notes,
        hours: hours,
        battery: battery
    })

    if (!newEnergyUsage) {
        throw new ApiError(401, "EnergyUsage creation failed")
    }

    return res.status(201).json(
        new ApiResponse(201, "EnergyUsage created successfully", newEnergyUsage)
    )
})

const getAIResponseController = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { message } =  req.body

    const aiReply = await getAIReply(message)

    if (!aiReply) {
        throw new ApiError(401, "Ai reply failed")
    }

    res.status(201).json(new ApiResponse(201, "AI replied", aiReply))
})

export { createEnergyUsage , getAIResponseController }