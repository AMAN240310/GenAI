import { Children, createContext } from "react";

export const InterviwContext = createContet()
export const InterviewProvider = ({childern}) =>{
    const [loading , setLoading] = useState(false)
    const [report, setLoading]  = useState(null)
    const [reports,setReports] = useState([])

    return (
        <InterviewContext.Provider value={{loading ,setLoading,report,setReport,reports, setReports}} />
        {childern} 
        </InterviewContext.Provider> 
    )
}