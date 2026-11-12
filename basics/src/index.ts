import {OpenAI} from "openai";
import {encoding_for_model} from 'tiktoken'

const openai = new OpenAI();

async function main() {
  const response = await openai.chat.completions.create({
    model: "gpt-6-luna",
    // messages: [
    //   {
    //     role: "user", // system, user, asssistant
    //     // content: "Which GPT models are useful for learning generative AI?",
    //     // content: "WHich is the best programming language",
    //     content: "Which is the tallest mountain in the world"
    //   },
    // ],
    // messages: [
    //   {
    //     role: "system",
    //     content: "Reply in a simple manner with less 100 words"
    //   },
    //   {
    //     role: "user",
    //     content: "What is typescript",
    //   }

    // ],
    // messages: [
    //   {
    //     role: "system",
    //     content: `Reply in simple manner in less than 100 works in json format, like this: 
    //       numberOfWords: total words count,
    //       answer: your answer
    //     `,
    //   },
    //   {
    //     role: "user",
    //     content: "What is typescript",
    //   },
    // ],
    messages: [
      {
        role: "user",
        content: 'Say something cool in 200 words or limit',
      }
    ],
    // temperature: 1, // controls randomness in response from 0 to 2
    // top_p: 0.5,     // controls diversity in response from 0 to 1
    max_completion_tokens: 100,
    // n: 2, // Total number of responses(limit it almost as it will consume more tokens),
    frequency_penalty: 1.5, // It controls hw strongly a model avoid repeating tokens it as already used
    seed: 7777 // Its like kind of version, changing seed provides different response
  });

  console.log(response.choices[0].message.content);

  // ----- role : "assistant" -> reply from model ---- //
  // console.log(response.choices[0].message);
}

// Find the token used for request

// function encodePrompt() {
//   const prompt = "How are you today ?";
//   const encoder = encoding_for_model('gpt-4o');
//   const words = encoder.encode(prompt);
//   console.log("words", words); 
// }

// encodePrompt() // return the array of token id's

main();