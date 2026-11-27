const express = require('express');
const authRouter = require('./routes/auth.routes');
const cors = require("cors")
const cookieparser= require("cookie-parser");

const app = express();

app.use(cookieparser())

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

// require  the routes here 
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

// using all routes here 
app.use("/api/auth" , authRouter)
app.use( "api/interviewroute", interviewRouter)

module.exports = app
