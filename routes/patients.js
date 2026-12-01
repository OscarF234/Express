import express from "express"
import { patients } from "../models/patients.js"

const router = express.Router()

router.get("/", (req, res) => {
    res.json(patients)
})

router.get("/:id", (req, res) => {
    const { id } = req.params
    const patient = patients.find((p) => p.id === id)
    if (!patient) {
        return res.status(404).json({
            error: `Patient ${id} not found`
        })
    }
    res.json(patient)
})

export default router