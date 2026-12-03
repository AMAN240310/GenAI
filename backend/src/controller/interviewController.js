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


async function getInterviewReportByIdContoller(req,res){
  const {interviewId} = req.parms
  const interviewReport = await interviewReportModel.findOne({_id:interviewId,user:req.user.id})

  if( interviewreport ){
    return res.status(404).json({
      message:"Interview report not found"
    })
  }

  res.status(200).json({
    message :"Interview Report Fetched Successfullly ",
    interviewReport

  })
}

async function getAllInterviewReportController(req,res){
  const interviewReports = (await interviewReportModel.find({user:req.user.id})).sort({createdAt:-1}).select("-resume -selfDescription -skillGaps - jobDescripton - __v -technicalQuestion-behaviouralQuestion-skillGaps-preperationPlan")
  res.status(200).json({
    message:"ALL interview reprorts are fetched succesfully ",
    interviewReport
  })
}


module.exports = { generatInterviewContoller ,getInterviewReportByIdContoller ,getAllInterviewReportController}