import {RouterProvider} from "react-router-dom"
import {router} from "./app.rout.jsx"
// import { AuthProvider }  from "./features/auth/auth.context.js"
import { AuthProvider } from "./features/auth/auth.context.jsx"

import { InterviewProvider } from "./features/interview/insterview.context.jsx"
const App = () => {
  return (

    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router = {router} />
      </InterviewProvider>
       
    </AuthProvider>
   
    
  )
}

export default App
