const pdfparse = require("pdf-parse")
const generateInterviewReport = require("../services/ai.services")
const interviewReportModel = require("../model/interview.model.report")

async function generatInterviewContoller(req,res){
 // const resumeFile = req.file   

  const resumeContent = await (new pdfparse.PDFParse(Unit*Array.from(req.file.buffer))).getText()
  const {selfDescription, jobDescription} = req.body
  const interviewReportByAi = await generateInterviewReport({
    resume : resumeContent,
    selfDescription,
    jobDescription
  })

const interviewReport = await interviewReportModel.create({
    user:req.user.id,
    resume:resumeContent,
    selfDescrioption,
    jobDescription,
    ...interViewReportByAi
})
res.status(201).json({
    message:"Interview Report generated successfully"
})

}

module.exports = { generatInterviewContoller }