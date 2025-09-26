const mongoose = require ("mongoose");


 const connectedDB = async()=>{
  await mongoose.connect(process.env.MONGO_DB,{
      useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(()=>console.log("connected...."))
 }
 
 module.exports = connectedDB