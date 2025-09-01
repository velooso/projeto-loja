const mysql = require('mysql2')

const pool = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'velosocompany'
})

pool.getConnection((err, connection) => {
  if(err) {
    console.error('Erro ao conectar ao banco', err)
    }
  
    connection.release()
})

module.exports = pool