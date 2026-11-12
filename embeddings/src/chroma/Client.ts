import { ChromaClient, EmbeddingFunction } from "chromadb";
import { OpenAIEmbeddingFunction } from "@chroma-core/openai";
const client = new ChromaClient({
  //   path: "http://localhost:8000/",
  host: "localhost",
  port: 8000,
  ssl: false,
});

const embeddingFunction = new OpenAIEmbeddingFunction({
  apiKey: process.env.OPENAI_API_KEY!,
  modelName: "text-embedding-3-small",
});

async function main() {
  const response = await client.createCollection({
    name: "data-test4",
    embeddingFunction: embeddingFunction,
  });

  console.log("response table creation", response);

  return response;
}

// const client = new ChromaClient({
//   path: "http://localhost:8000/",
//   tenant: "my_tenant",
//   database: "my_database",
// });

// main();

async function addData() {
  const collection = await client.getCollection({
    name: "data-test4",
  });
  const response = await collection.add({
    ids: ["id0"],
    documents: ["Javascript is a programming language"],
    // giving manual embeddings is depreciated install this @chroma-core/default-embed to avoid error
    // embeddings: [[0.11, 0.15, 0.3]],
  });

    console.log("response while adding row", response)

}

addData();
