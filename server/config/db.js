const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log('well connected to the database in cloud')
    } catch (error) {
        console.log('Failed to connect to the database, ' ,error)
    }
}


module.exports =connectDB;
 