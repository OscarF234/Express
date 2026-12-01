import express from "express"
import { drugs } from "../models/drugs.js"

const router = express.Router()

router.get("/", (req, res) => {
    res.json(drugs)
})

router.get("/:id", (req, res) => {
    const { id } = req.params
    const drug = drugs.find((d) => d.id === id)
    if (!drug) {
        return res.status(404).json({
            error: `Drug ${id} not found`
        })
    }
    res.json(drug)
})

export default router