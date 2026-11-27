import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
  apiKey: process.env.PINECONE_KEY!,
});

// async function main() {
//   await pc.createIndex({
//     name: "dummy-collection",
//     dimension: 1536,
//     metric: "cosine",
//     spec: {
//       serverless: {
//         cloud: "aws",
//         region: "us-east-1",
//       },
//     },
//   });
// }

// main();

/* Task

    1. Create Index
    2. List Index
    3. Get Index - add metadata type
    4. Describe index
    5. Create collection
    6. Upsert(add data to the db)
    7. Query(id or embedding)
*/

// metadata -> more information
type CoolType = {
  coolness: number;
  reference: string;
};

async function getIndex() {
  const index = pc.index<CoolType>({
    name: "dummy-collection",
  });

  return index;
}

// namespace partition vectors fron an indec into smaller groups. Make operations limited to one namespace
// namespace is used for segregation of vectors
/* Example: Segregation of different documents within a index
            Pinecone index: documents
                ├── Namespace: personal
                ├── Namespace: education
                └── Namespace: professional
*/
async function createNamespace() {
  const index = await getIndex();
  const namespace = await index.namespace("dummy-collection-namespace");
}

async function listIndexes(id: string) {
  const list = pc.indexes.list();
  return list;
}

function generateRandomNumber(length: number) {
  return Array.from({ length }, () => Math.random());
}

async function upsertVectors() {
  const embeddings = generateRandomNumber(1536);
  const index = await getIndex();

  const response = await index.upsert({
    records: [
      {
        id: "id-1",
        values: embeddings,

        metadata: {
          coolness: 1,
          reference: "abcd",
        },
      },
    ],
  });

  console.log("response", response);
}

async function queryVectors() {
  const index = await getIndex();
  const result = await index.query({
    id: "id-1",
    topK: 1, // total number of results
    includeMetadata: true
  });

  console.log("result", result);
}

async function createIndex() {
  await pc.indexes.create({
    name: "dummy-collection",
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

async function main() {
  //   await upsertVectors();
  await queryVectors();
}

main();

// async function createIndex(idx: string) {
//   const indexModel = await pc.indexes.create({
//     name: "dummy-collection",

//     // dense_vector: Store standard embedding vectors.
//     // dimension: 1536: Every vector must contain exactly 1536 numbers.
//     // metric: "cosine": Compare vectors using cosine similarity.
//     // _values: Pinecone’s reserved field for normal index.upsert() and index.query() operations.

//     // It is called “dense” because almost every position contains a meaningful non-zero number.
//     // A sparse_vector, by comparison, contains mostly zeros and is commonly used for keyword-style retrieval.

//     schema: {
//       fields: {
//         _values: {
//           type: "dense_vector", // regular embedding : a fixed-length array of decimal numbers.
//           dimension: 1536,
//           metric: "cosine",
//         },
//       },
//     },

//     deployment: {
//       deploymentType: "managed",
//       cloud: "aws",
//       region: "us-east-1",
//     },

//     waitUntilReady: true,
//     timeout: 180_000,
//   });

//   const index = pc.index({
//     host: indexModel.host,
//   });
// }
