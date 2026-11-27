import { Pinecone } from "@pinecone-database/pinecone";
import OpenAI from "openai";

const pc = new Pinecone({
  apiKey: process.env.PINECONE_KEY!,
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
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

type Info = {
  info: string;
  reference: string;
  relevance: number;
};

const generalInfo: Info[] = [
  {
    info: studentInfo,
    reference: "some student 123",
    relevance: 0.9,
  },
  {
    info: clubInfo,
    reference: "some club 456",
    relevance: 0.8,
  },
  {
    info: universityInfo,
    reference: "some university 123",
    relevance: 0.7,
  },
];


// road map
// create index
// push row data into index
// store the embeddings into vector database
// use open ai to get relebvant info based on the question to query the database

async function createIndex() {
  await pc.indexes.create({
    name: "general-info",
    dimension: 1536,
    metric: "cosine",
    spec: {
      serverless: {
        cloud: "aws",
        region: "us-east-1",
      },
    },
  });
}

const pcIndex = pc.index<Info>("general-info");

async function dataToEmbed() {
  // const index = await getIndex();

  await Promise.all(
    generalInfo.map(async (item, index) => {
      const embeddings = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: item.info,
      });

      const embeddingData = embeddings.data[0].embedding;

      await pcIndex.upsert({
        records: [
          {
            id: `is-${index}`,
            values: embeddingData,
            metadata: item,
          },
        ],
      });
    }),
  );
}

async function queryVector(question: string) {
  const queryEmbedding = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: question,
  });

  const result = await pcIndex.query({
    vector: queryEmbedding.data[0].embedding,
    includeValues: true,
    includeMetadata: true,
    topK: 1,
  });

  // console.log("result", result);

  return result;
}

  async function relevantChatbot(relevantData: string, question: string) {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 0,
      messages: [
        {
          role: "assistant",
          content: `Answer the next question using this information: ${relevantData}`, // context injection
        },
        {
          role: "user",
          content: question,
        },
      ],
    });

    console.log("response", response.choices[0].message);

    return response;
  }


  async function main() {
    const question =
      "What does Alexandra Thompson like to do in her free time?";

    // await createIndex();
    // await dataToEmbed();
    const result = await queryVector(question);

    const relevantInfo = result.matches[0].metadata;

    if (relevantInfo) {
      relevantChatbot(relevantInfo.info, question);
    }
  }


main();
