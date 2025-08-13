const mongoose = require ("mongoose");


 const connectedDB = async()=>{
  await mongoose.connect(process.env.CONNECTION_STRING,{
      useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(()=>console.log("connected...."))
 }
 
 module.exports = connectedDB