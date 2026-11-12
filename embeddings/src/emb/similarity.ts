import { loadData, generateEmbeddings, dataWithEmbeddings } from "./data";

export function dotProduct(a: number[], b: number[]) {
  return a.map((value, index) => value * b[index]).reduce((a, b) => a + b, 0);
}

export function cosineSimilarity(a: number[], b: number[]) {
  const product = dotProduct(a, b);
  const aMagnitude = Math.sqrt(
    a.map((value) => value * value).reduce((a, b) => a + b, 0),
  );
  const bMagnitude = Math.sqrt(
    b.map((value) => value * value).reduce((a, b) => a + b, 0),
  );

  return product / (aMagnitude * bMagnitude);
}

async function main() {
  const dataWithEmbeddings: dataWithEmbeddings[] = loadData(
    "dataWithEmbeddings.json",
  );

  // const keySearch = "animal";
  //   const keySearch = "cat";
  //     const keySearch = "fly";
  //   const keySearch = "wings";

  const keySearch = "birds";

  const simialarities: {
    input: string;
    similarity: number;
  }[] = [];

  const response = await generateEmbeddings(keySearch);

  for (const entry of dataWithEmbeddings) {
    // Try dotProduct or cosineSimilarity
    const similarity = dotProduct(entry.embedding, response.data[0].embedding);
    simialarities.push({
      input: entry.input,
      similarity,
    });
  }

  console.log("simialarities", simialarities);
}

// main();
