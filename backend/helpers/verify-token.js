const jwt = require('jsonwebtoken')
const getToken = require('./get-token')

const checkToken = (req, res, next) => {
    
    if(!req.headers.authorization){
        return res.status(422).json({message: 'Acesso Negado!'})
    }

    
    const token = getToken(req)
    if(!token){
        return res.status(422).json({message: 'Acesso negado!'})
    }

    try {
        const verified = jwt.verify(token, 'nossosecreat')
        req.user = verified
        next()
    } catch (error) {
        return res.status(200).json({message: 'Token inválido'})
    }
}

module.exports = checkToken