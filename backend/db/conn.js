const { Sequelize } = require('sequelize')

const db = new Sequelize('bd_03', 'root', 'senai',{
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

db.authenticate()
.then(()=>{
    console.log('Conexão com o banco de dados realizada com sucesso')
})
.catch((err)=>{
    console.log('Conexão com o banco de dados NÂO realizada ',err)
})

module.exports = db