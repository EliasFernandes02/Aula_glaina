// status code + mensagem
// chamar o repository

import * as cupomDescontoRepository from "../repository/cupomDescontoRepository.js"
import express from "express"

export const index = async (req,res) => {
    try {
        const [cupomDesconto] = await cupomDescontoRepository.index()
        
        res.status(200).json(cupomDesconto)
    } catch (error) {
         res.status(500).json(error)
    }
}


export const show = async (req,res) => {
    try {
        let id = req.params.id 

        if(id === null || id === undefined) {
            res.status(404).json({
                message:"Elemento não encontrado"
            })
        }

        const [cupomDesconto] = await cupomDescontoRepository.show(id)

        res.status(200).json(cupomDesconto)
    } catch (error) {
         res.status(500).json(error)
    }
}

export const create = async (req,res) => {
    try {
        let {nome,valor} = req.body

        if(nome === undefined || valor === undefined) {
            res.status(400).json({
                message:"Insira valores válidos"
            })
        }

        const [cupomDesconto] = await cupomDescontoRepository.create(nome,valor)

        res.status(200).json({
            message:"Cupom cadastrado com sucesso"
        })
    } catch (error) {
         res.status(500).json(error)
    }
}

export const update = async (req,res) => {
    try {
        let {nome,valor} = req.body
        let id = req.params.id 
       
        
        if(nome === undefined || valor === undefined ) {
            res.status(400).json({
                message:"Insira valores válidos"
            })
        }

        if(id === null || id === undefined) {
            res.status(404).json({
                message:"Elemento não encontrado"
            })
        }
        const [cupomDesconto] = await cupomDescontoRepository.update(id,nome,valor)

        res.status(200).json({
            message:"Cupom atualizado com sucesso"
        })
    } catch (error) {
         res.status(500).json(error)
    }
}

export const destroy = async (req,res) => {
    try {
        let id = req.params.id 

        if(id === null || id === undefined) {
            res.status(404).json({
                message:"Elemento não encontrado"
            })
        }

        const [cupomDesconto] = await cupomDescontoRepository.destroy(id)

        res.status(200).json({
            message:"Elemento removido com sucesso"
        })
    } catch (error) {
         res.status(500).json(error)
    }
}