import dotenv from "dotenv"
import Groq from "groq-sdk"

dotenv.config()


const groq = new Groq({
    apiKey: process.env.GROQ_AI_API!
})

export async function getAIReply(message: string) {
    try {

        const params: Groq.Chat.CompletionCreateParams = {
            messages: [
                { role: 'system', content: "You are a concise, helpful assistant." },
                { role: 'user', content: message }
            ],
            model: "openai/gpt-oss-20b",
            temperature: 0.5,
            max_completion_tokens: 1024,
        }

        const completition : Groq.Chat.ChatCompletion = await groq.chat.completions.create(params)

        return completition.choices[0]?.message?.content || "No Response"
   
 
    } catch (error : unknown) {
        if(error instanceof Error) {
            console.log("Error while generating AI Response" , error.message)
            return
        }
        console.log("unknown error while generating ai response")
    }
}

