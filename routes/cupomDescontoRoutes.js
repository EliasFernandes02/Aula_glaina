import express from "express"
import * as cupomDescontoController from "../controller/cupomDescontoController.js"

const router = express.Router()

router.get("/cupom_desconto", cupomDescontoController.index)
router.get("/cupom_desconto/:id", cupomDescontoController.show)
router.post("/cupom_desconto", cupomDescontoController.create)
router.put("/cupom_desconto/:id", cupomDescontoController.update)
router.delete("/cupom_desconto/:id", cupomDescontoController.destroy)

export default router

// Create POST
// Read GET
// Update PUT
// Delete DELETE

