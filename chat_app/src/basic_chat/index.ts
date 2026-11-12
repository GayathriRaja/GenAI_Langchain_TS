// console.log(process.env.OPENAI_API_KEY);

import OpenAI from "openai";
import { encoding_for_model } from "tiktoken";

const openai = new OpenAI();
const MAX_TOKEN = 200;
const encoder = encoding_for_model("gpt-4o");

const context: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
  {
    role: "system",
    content: "You are a helpfull bot",
  },
];

async function createChatCompletion() {
  const response = await openai.chat.completions.create({
    model: "gpt-6-luna",
    messages: context,
  });

  const responseMessage = response.choices[0].message;
  context.push(responseMessage);

  //   context.push({
  //     role: "assistant",
  //     content: responseMessage.content,
  //   });
  if (response.usage && response.usage) {
    deleteOlderMessages();
  }

  console.log("Response", response.choices[0].message.content);
}

process.stdin.addListener("data", async function name(input) {
  const userInput = input.toString().trim();
  context.push({
    role: "user",
    content: userInput,
  });

  await createChatCompletion();
});

// console.log('context context ............', context)

function deleteOlderMessages() {
  let contextLength = getContextLength();
  if (contextLength > MAX_TOKEN) {
    for (let i = 0; i < contextLength; i++) {
      const message = context[i];
      if (message.role !== "system") {
        context.splice(i, 1);
        contextLength = getContextLength();
        console.log("current context length", contextLength);
        break;
      }
    }
  }
}

function getContextLength() {
  let length = 0;
  context.forEach((message) => {
    if (typeof message.content === "string") {
      length += encoder.encode(message.content).length;
    } else if (Array.isArray(message.content)) {
      message.content.forEach((messageContent) => {
        if (messageContent.type === "text") {
          length += encoder.encode(messageContent.text).length;
        }
      });
    }
  });
  return length;
}
