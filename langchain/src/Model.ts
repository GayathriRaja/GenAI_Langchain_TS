import { ChatOpenAI } from "@langchain/openai";

const apiKey = process.env.OPENAI_API_KEY!;

const model = new ChatOpenAI({
  model: "gpt-6-luna",
  // temperature: 0.8,
  maxTokens: 700,
  // verbose: true,
  apiKey,
});

async function main() {
  //------------ SINGLE request ------------------------------------
  // const response = await model.invoke("Give 5 good books to read");
    // console.log("response", response.content);


  //------------ MULTIPLE request -----------------------------------
  // const response = await model.batch([
  //   "Hi, how are you doing?",
  //   "Give 2 good books to read",
  // ]);

  // console.log("response", response);


  //--------------------CHUNK BY CHUNK Response-------------------------
  const response = await model.stream("Give 2 good books to read");

  for await(const chunk of response) {
    console.log(chunk.content);
  }
}

main();
