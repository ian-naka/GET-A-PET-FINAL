const User = require('../models/User')

const bcrypt = require('bcryptjs')

const createUserToken = require('../helpers/create-user-token')

module.exports = class UserController{
    static async register(req,res){
        const {name, email, phone, password, confirmpassword } = req.body || {}

        if(!name){
            res.status(422).json({message: 'O nome é obrigatório.'})
            return
        }
        if(!email){
            res.status(422).json({message: 'O e-mail é obrigatório.'})
        }
        if(!phone){
            res.status(422).json({message: 'O telefone é obrigatório.'})
        }
        if(!password){
            res.status(422).json({message: 'A senha é obrigatória.'})
        }
        if(!confirmpassword){
            res.status(422).json({message: 'A confirmação de senha é obrigatória.'})
        }
        if(confirmpassword !== password){
            res.status(422).json({message: 'A senha e a confirmação de senha devem ser iguais.'})
        }

        const UserExists =  await User.findOne({email: email })

        if(UserExists){
            res.status(422).json({message: 'Esse e-mail já está cadastrado. Por favor, utilize outro e-mail.'})
            return
        }
        const salt = await bcrypt.genSalt(12)
        const passwordHash = await bcrypt.hash(password, salt)
        const user = new User({
            name: name,
            email: email,
            phone: phone,
            password: passwordHash,
        })
        try {
            const newUser = await user.save()
            await createUserToken(newUser, req, res)
        } catch (error) {
            res.status(422).json({message: error})
        }
    }
}