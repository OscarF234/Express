import express from "express"
import drugRoutes from "./routes/drugs.js"
import patientRoutes from "./routes/patients.js"

const app = express()
const PORT = 3000

app.get("/api/health", (req, res) => {res.json({ status: "ok" })})

app.use("/api/drugs", drugRoutes)

app.use("/api/patients", patientRoutes)

app.use((req, res) => {
    res.status(404).json({
        error: `No route for ${req.method} ${req.path}`
    })
})

app.listen(PORT, () => {
    console.log(`EMR APO listening on hppt://localhost:${PORT}`)
})