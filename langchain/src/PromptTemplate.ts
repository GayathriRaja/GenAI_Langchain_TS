import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

const model = new ChatOpenAI({
  model: "gpt-4o",
});

async function promtTemplate() {
  // Reusing the same prompt Injecting dynamic values
  const prompt = ChatPromptTemplate.fromTemplate(
    "explain about {product_name} in 100 words",
  );

  // To get final prompt with dynamic value
  const whole_promt = await prompt.format({
    product_name: "Bicycle",
  });

  console.log("whole_promt", whole_promt);

  const chain = prompt.pipe(model);

  const response = await chain.invoke({
    product_name: "Bicycle",
  });

  console.log('response', response.content)
}

// promtTemplate();


async function fromMessages() {

    // For multiple messgaes
    const prompt = ChatPromptTemplate.fromMessages([
      ["system", "explain about product provided by user in 100 words"],
      ['human', '{product_name}']
    ]);

    const chain = prompt.pipe(model);
    const response = await chain.invoke({
      product_name: "Train",
    });

    console.log("response", response.content);
}

fromMessages()
