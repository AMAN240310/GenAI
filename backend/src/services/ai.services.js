const {GoogleGenAI} = require("@google/genai")
const { z } = require("zod")
const {zodToJsonSchema, jsondescribe} = require("zod-to-json-schema")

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
    matchScore:z.number().describe("A Score between 0 to 100 indicatig how well the candidates proof of work and getting a job"),

    technicalQuestions: z.array(z.object({
        question:z.string().describe("The technical question can be asked in the interview "),
        intention: z.string().describe("The intention of the interview behind asking the questoin "),
        answer: z.string().describe("how to answer this quesiotn , what points to cover , what approach should be ")

    })).describe("Technical quesoint that can be asked in the inteview along with it "),
        BehavioralQuestions: z.array(z.object({
        question:z.string().describe("The technical question can be asked in the interview "),
        intention: z.string().describe("The intention of the interview behind asking the questoin "),
        answer: z.string().describe("how to answer this quesiotn , what points to cover , what approach should be ")

    })).describe("The behavioural question that should be asked to it  "),
    SkillGap:z.array(z.object({
        Skill:z.string().describe("The skill whihc the candidate is lacjiung "),
        severity:z.enum(["low" , "medium" , "high "]).describe("the seerity of this skill gao ")
    })).describe(" List of skill gaps in the candidate aloing with theeir data  "),
    preperationPlan : z.array(z.object({
        day: z.number().describe("the day number in the preperation plan "),
        focus: z.string().describe("The main focus of this day in the preperation "),
        tasks:z.array(z.string()).describe("List of taks to be done on this calender")
    })).describe("A day- wise preperation plan for the academics to follow through the journey")
    
    title:z.string().describe("the title of the job for which the interview report is genetated")
     
})


// here we   call the ai and provide our json format and the ai will proivde us in the same way 
async function generateTnterviewReport({resume, selfdescribe, jobdescribe}){
     
    const prompt =  ` Genaerate an interview report for a cnadidate wit hthe following datails
    Resume: ${resume}
    Self describe: ${selfdescribe}
    job describe: ${jobdescribe}
`
     const response = await ai.models.generateContent({
        model:"gemini-2.5-flash", 
        contents: prompt,
        config:{
        responseMimeType:"application/json",
        responseJsonSchema: zodToJsonSchema(interviewReportSchema)
       } 
     })


     console.log(JSON.parse(response.text))
}

module.exports = generateTnterviewReport