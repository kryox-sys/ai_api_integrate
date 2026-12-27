import mongoose, { Mongoose, type Document, type Model, type Types } from "mongoose"

interface IHours {
    hour: number
    demand_kwh: number
    solar_kwh: number
    tariff_bdt_per_kwh: number
}

interface IBattery {
    capacity_kwh: number
    initial_energy_kwh: number
    minimum_energy_kwh: number
    max_charge_kwh_per_hour: number
    max_discharge_kwh_per_hour: number
}

interface IEnergy {
    scenario_id: string
    operator_notes: string[]
    hours: IHours[]
    battery: IBattery
}

const hoursSchema = new mongoose.Schema<IHours>({
    hour: {
        type: Number,
        required: true,
        default: 0
    },
    demand_kwh: {
        type: Number,
        required: true,
        default: 0
    },
    solar_kwh: {
        type: Number,
        required: true,
        default: 0
    },
    tariff_bdt_per_kwh: {
        type: Number,
        required: true,
        default: 0
    }
}, {
    timestamps: true
})

const batterySchema = new mongoose.Schema<IBattery>({
    capacity_kwh: {
        type: Number,
        required: true,
        default: 0
    },
    initial_energy_kwh: {
        type: Number,
        required: true,
        default: 0
    },
    max_charge_kwh_per_hour: {
        type: Number,
        required: true,
        default: 0
    },
    max_discharge_kwh_per_hour: {
        type: Number,
        required: true,
        default: 0
    },
    minimum_energy_kwh: {
        type: Number,
        required: true,
        default: 0
    },
}, {
    timestamps: true
})

const energySchema = new mongoose.Schema<IEnergy>({
    scenario_id: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    operator_notes: [String],
    hours: [hoursSchema],
    battery: batterySchema

}, {
    timestamps: true
})

export const EnergyUsage: Model<IEnergy> = mongoose.models.EnergyUsage || mongoose.model("EnergyUsage", energySchema)
