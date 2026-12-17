import mysql from "mysql2/promise"


 const connection = await mysql.createPool({
    host:"localhost",
    user:"",
    password:"",
    database:"techstore"
})

export default connection

//root
//1234