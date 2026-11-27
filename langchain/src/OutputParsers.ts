import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import {
  StringOutputParser,
  CommaSeparatedListOutputParser,
  StructuredOutputParser,
} from "@langchain/core/output_parsers";

const model = new ChatOpenAI({
  model: "gpt-4o",
});

async function stringParser() {
  const prompt = ChatPromptTemplate.fromTemplate(
    "Explain about {product_name} in 100 words",
  );

  // It extracts the text from model's AI message and returns Javascript string.
  const parser = new StringOutputParser();

  const chain = prompt.pipe(model).pipe(parser);

  const response = await chain.invoke({
    product_name: "Aeroplane",
  });

  console.log("response", response);
}

// stringParser();

async function commaSeperatedParser() {
  const prompt = ChatPromptTemplate.fromTemplate(
    "Provide first 5 ingredients, seperated by commas, for:  {food}",
  );

  const outputParser = new CommaSeparatedListOutputParser();
  const chain = prompt.pipe(model).pipe(outputParser);

  const repsonse = await chain.invoke({
    food: "bread",
  });

  console.log("repsonse", repsonse);
}

// commaSeperatedParser();

const solarSystem =
  "The solar system formed about 4.6 billion years ago from a collapsing cloud of gas and dust. It sits in the Milky Way galaxy and orbits the galactic center every 230 million years. According to Solar System, the Sun sits at the center and holds nearly all the system's mass. Gravity from the Sun keeps every planet, moon, asteroid, and comet in orbit.";

async function structuredOutputParsers() {
  const prompt = ChatPromptTemplate.fromTemplate(`
        Extract infromation from the phrase.
        Formatting intsruction: {format_instruction}
        Phrase: {phrase}
        `);

  const structuredParser = StructuredOutputParser.fromNamesAndDescriptions({
    // name: "the name of the person",
    // likes: "what the person likes",
    info: "sun location in solar system"
  });

  const chain = prompt.pipe(model).pipe(structuredParser);
  const response = await chain.invoke({
    // phrase: "John likes eating pineapple pizza",
    phrase:solarSystem,
    format_instruction: structuredParser.getFormatInstructions(),
  });

  console.log(response);
}

structuredOutputParsers();
