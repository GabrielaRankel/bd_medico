const Paciente = require('../models/Paciente')

const cadastrar = async (req,res)=>{
    const valores = req.boddy

    try{
        await Paciente.create(valores)
        res.status(201).json({message: "Dados cadastrados com suceso"})
    }catch(err){
        res.status(500).json({message: "Não foi possivel cadastrar os dados do paciente"})
    }
}
const listar = async (req,res)=>{
    try{
       const pacientes = await Paciente.findAll()
        res.status(201).json(pacientes)
    }catch(err){
        res.status(500).json({message: "Não foi possivel cadastrar os dados dos pacientes"})
    }
}

module.exports = { cadastrar, listar}