import axios from 'axios';

const api = axios.create({
    baseURL:"http://loaclhost:3000",
    withCredentials:true,  
})

//description

export const generateIneterviewReport = async ({jobDescription,selfDescription,resumeFile})=>{
    const formData = new FormData()
    formData.append("jobDescription", jobDescription)
    formData.append("selfDescription", selfDescription)
    formData.append("resum" , resumeFile)

    const response = await api.post("/api/interview/", formData,{
        header:{
            "Content-Type":"multipart/form-data"
        }
    })

    return response.data
}

//descrioptoin 

export const getInterviewReportById = async (interviewId) =>{
    const response = await api.get(`/api/interview/report/${interviewId}`)
    return response.data
}

//descipotoin 
export const getAllInterviewReports = async () =>{
    const response = await api.get("/api/interview")

    return response.data
}