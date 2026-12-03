import { createContext } from "react"
import {getAllInterviewReport,generateInterviewReport,getInterviewReportById} from "../services/interview.api"
import {useContext} from "react"
import {Interview} from "../interview.context"
 
//export const Interview = createContext()

export const useInterview = () =>{
     const context = useContext(InterviewContext)
     if(!context){
        throw new Error("useInterview must be used within an interviewProvier")

     }
     const {loading,setLoadin,repor, setReports,reports,setReports} = context 
     const generateReport = async ({jobDescription,selfDescription,resumFile}) =>{
        setLoading(true)
        try{
            const response = awit getInterviewReportById(interviewId)
            setReports(response.interviewId)


        }catch(error){
            console.log(error)

        }finally{
            setLoading(false)
        }
     }
     const getReportById = async (interviewId) =>{
        setLoadin(true)
        try{
            const response = await getReportById(interviewId)
            
        }catch(error){
             console.log(error)

        }finally{
            setLoading(false)
        }

     }
     const getReports = async () =>{

     }

     return {loading, report,reports, generateReport,getReportById, getReports}
}
