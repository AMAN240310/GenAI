import React,{useState,useRef} from 'react'
import { useInterview } from '../hooks/use.interview'

const home = () => {
   const {loading,generateReport} = useInterview()
    const [jobDescription,setJobDescription] = useState("")
    const [selfDescription,setSelfDescription] = useState("")
    const resumeInputRef = useRef()
  return (
    <main className='flex flex-col items-center justify-center h-screen bg-gray-100'>

          <div>
             <textarea className='w-1/2 h-1/2 p-4 border border-gray-300 rounded-lg resize-none' placeholder='Type your text here...'>
           
           </textarea>          
          </div>

          <div>
            <textarea className='w-1/2 h-1/2 p-4 border border-gray-300 rounded-lg resize-none' placeholder='Type your text here...'> 
            </textarea>
          </div>
     <button className='mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600'>Submit</button>
      
    </main>
  )
}

export default home
