import { ChromaClient } from "chromadb";
import { OpenAIEmbeddingFunction } from "@chroma-core/openai";
import OpenAI from "openai";

const client = new ChromaClient({
  host: "localhost",
  port: 8000,
  ssl: false,
});

const studentInfo = `Alexandra Thompson, a 19-year-old computer science sophomore with a 3.7 GPA,
is a member of the programming and chess clubs who enjoys pizza, swimming, and hiking
in her free time in hopes of working at a tech company after graduating from the University of Washington.`;

const clubInfo = `The university chess club provides an outlet for students to come together and enjoy playing
the classic strategy game of chess. Members of all skill levels are welcome, from beginners learning
the rules to experienced tournament players. The club typically meets a few times per week to play casual games,
participate in tournaments, analyze famous chess matches, and improve members' skills.`;

const universityInfo = `The University of Washington, founded in 1861 in Seattle, is a public research university
with over 45,000 students across three campuses in Seattle, Tacoma, and Bothell.
As the flagship institution of the six public universities in Washington state,
UW encompasses over 500 buildings and 20 million square feet of space,
including one of the largest library systems in the world.`;

const collectionName = "personal-info";

const embeddingFunction = new OpenAIEmbeddingFunction({
  apiKey: process.env.OPENAI_API_KEY,
  modelName: "text-embedding-3-small",
});

async function createCollection() {
  await client.createCollection({
    name: collectionName,
  });
}

// The supplied embeddingFunction is used when Chroma needs to generate 
// embeddings—for example, when adding text documents or querying with queryTexts.

async function getCollection() {
  const collection = await client.getCollection({
    name: collectionName,
    embeddingFunction,
  });

  return collection;
}

async function populateCollection() {
  const collection = await getCollection();
  await collection.add({
    documents: [studentInfo, clubInfo, universityInfo],
    ids: ["id0", "id1", "id2"],
  });
}

// When a document is added, its text is converted into an embedding. When a question 
// is submitted, the question is also converted into an embedding. 
// Chroma then compares those vectors to find the most semantically similar document.

async function askQUestion() {
  const question = "What does Alexandra Thompson like to do in her free time?";
  const collection = await getCollection();
  const result = await collection.query({
    queryTexts: [question],
    nResults: 1,
  });

//   result.documents is nested because
//   Chroma supports multiple questions and multiple results for every question.
  const relevantInfo = result.documents[0][0];
  const openai = new OpenAI();

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    temperature: 0,
    messages: [
      {
        role: "assistant",
        content: `Answer the next question using this information: ${relevantInfo}`, // context injection
      },
      {
        role: "user",
        content: question,
      },
    ],
  });

  const responsemessage = response.choices[0].message;
  console.log(responsemessage.content);
}

async function main() {
  //   await createCollection();
  //   await populateCollection();

  await askQUestion();
}

main();
