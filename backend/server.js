
require("dotenv").config();
const app = require("./src/app")
const connectToDB = require("./src/db/db");

const {resume}

connectToDB();
app.listen(process.env.PORT,()=>{
     
    console.log("server is running at port"+ process.env.PORT);

} )