const {GoogleGEnAI} = require("@google/genai")
const { z } = require("zod")
const {zodToJsonSchema, jsonDescription} = require("zod-to-json-schema")

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API

})



// async function invoteGeminiAPi(){
//     const response = await ai.models.generateContent({
//         model: "gemini-2.5-flash",
//         content : " Hello gemin ! Explain What is Interview "
//     })
//     console.log(response.txt )

// }


//this schema will be give to the ai in the same way tat we created here 
const interviewReportSchema = z.object({
    matchScore:z.number().description("A Score between 0 to 100 indicatig how well the candidates proof of work and getting a job"),

    technicalQuestions: z.array(z.object({
        question:z.string().description("The technical question can be asked in the interview "),
        intention: z.string().description("The intention of the interview behind asking the questoin "),
        answer: z.string().description("how to answer this quesiotn , what points to cover , what approach should be ")

    })).description("Technical quesoint that can be asked in the inteview along with it "),
        BehavioralQuestions: z.array(z.object({
        question:z.string().description("The technical question can be asked in the interview "),
        intention: z.string().description("The intention of the interview behind asking the questoin "),
        answer: z.string().description("how to answer this quesiotn , what points to cover , what approach should be ")

    })).description("The behavioural question that should be asked to it  "),
    SkillGap:z.array(z.object({
        Skill:z.string().description("The skill whihc the candidate is lacjiung "),
        severity:z.enum(["low" , "medium" , "high "]).description("the seerity of this skill gao ")
    })).description(" List of skill gaps in the candidate aloing with theeir data  "),
    preperationPlan : z.array(z.object({
        day: z.number().description("the day number in the preperation plan "),
        focus: z.string().description("The main focus of this day in the preperation "),
        tasks:z.array(z.string()).description("List of taks to be done on this calender")
    })).description("A day- wise preperation plan for the academics to follow through the journey")
    

})


// here we   call the ai and provide our json format and the ai will proivde us in the same way 
async function generateTnterviewReport({resume, selfDescription, jobDescription}){
     
    const prompt =  ` Genaerate an interview report for a cnadidate wit hthe following datails
    Resume: ${Resume}
    Self Description: ${selfDescription}
    job Description: ${jsonDescription}
`
     const response = await ai.models.generateContent({
        model : process.env.GEMINI_MODEL,
       content:"",
       config:{
        responseMimeType:"application/json",
        responseJsonSchema: zodToJsonSchema(interviewReportSchema)
       } 
     })

     console.log(JSON.parse(resonse.text))
}

module.exports = invokeGeminiAi