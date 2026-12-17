import connection  from "../db/connection.js";

export const index = async() => {
    return await connection.query("SELECT * FROM cupom_desconto")

}

export const show = async(id) => {
    return await connection.query("SELECT * FROM cupom_desconto WHERE id = ?", [id])

}

export const create = async(nome,valor) => {
    return await connection.query("INSERT INTO cupom_desconto(nome,valor) VALUES(?,?)", [nome,valor])

}

export const update = async(id,nome,valor) => {
     
    return await connection.query("UPDATE cupom_desconto SET nome = ?, valor = ? WHERE id = ?", [nome,valor,id])

}

export const destroy = async(id) => {
    return await connection.query("DELETE FROM cupom_desconto WHERE id = ?", [id])

}