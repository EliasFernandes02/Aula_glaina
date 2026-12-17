import express from "express"
import cupomDescontoRoutes from "./routes/cupomDescontoRoutes.js"

const app = express()
const PORT = 3300

app.use(express.json())

app.use("/",cupomDescontoRoutes)

app.listen(PORT,() => {
    console.log(`Aplicação rodando na porta ${PORT}`);
    
})


