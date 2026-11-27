const express = require("express")
const authMiddleware = require("../Middleware/auth.middleware")
const interviewController = require("../controller/interviewController")
const upload = require("../Middleware/file.middleware")

const interviewRouter = express.Router()


// route post /api/interview
// description generate new interview rep[ort on tjhe basic of user slef description resume pdf 
// acces priveate

interviewRouter.post("/" , authMiddleware.authUser, upload.single("resume") , interviewController.generatInterviewContoller);


module.exports = interviewRouter 