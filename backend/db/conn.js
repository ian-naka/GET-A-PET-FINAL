const mongoose = require('mongoose')

async function main(){
    await mongoose.connect('mongodb://localhost:27017/getapet')
    console.log('Conectamos no MongoDB no banco getapet.')
}

main().catch((err) => {
    console.log(`Houve um erro na conexão ao mongoDB: ${err}`)
})

module.exports = mongoose