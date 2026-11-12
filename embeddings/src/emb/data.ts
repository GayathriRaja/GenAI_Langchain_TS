import { readFileSync, writeFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import OpenAI from "openai";

const openai = new OpenAI();

/* 
    Embeddings -> It will convert text or sentance into list of number
    The complete list forms mathematical pattern represenating a sentence meaning.
    That pattern is compared with another complete pattern to calculate how simialr the two meanings
    are.

    text-embedding-3-small -> default -> 1,536 dimensions(Basically the sentence is 
    converted to list of number pattern with this many dimesions)

    Example: "JAVSCTIPT" -> [0.11, 0.67, 0.32, ...........................................]

    It uses dot product, Euclidean distance and Cosine similarity(IMPLEMENTATION IN similarity.js)

    Ranges between -1 to 1,
    1 -> same direction, very similar
    0.5 -> somewhat similar
    0 -> unrelated directions
    -1 -> completely Opposite directions
*/


export type dataWithEmbeddings = {
  input: string,
  embedding: number[]
}

export async function generateEmbeddings(input: string | string[]) {
  const response = await openai.embeddings.create({
    input: input,
    model: "text-embedding-3-small",
  });

  // console.log("response", response.data[0].embedding);
  // Number of inputs, same list of data
  // Default length 1536
  // return response.data[0].embedding;

  return response;
}

// generateEmbeddings(["JS is a scripting language", "python"]);

export function loadData<T>(filename: string): T {
  const path = join(__dirname, filename);
  const rawdata = readFileSync(path) // It basically gets data from this path
  return JSON.parse(rawdata.toString()) // converts to json objects
}

export function saveJSONData(filename: string, data: any){
  const dataString = JSON.stringify(data);
  const bufferData = Buffer.from(dataString); // Converts each character to its UTF-8 bytes 
  const path = join(__dirname, filename);
  writeFileSync(path, bufferData);
  console.log(`save data to ${filename}`)
}

async function main(){
    const data = loadData<string | string[]>("rawData.json");
    const embeddings = await generateEmbeddings(data);

    const dataWithEmbeddings: dataWithEmbeddings[] = []

    for (let i = 0; i < embeddings.data.length; i++) {
      const formatData: dataWithEmbeddings = {
        input: data[i],
        embedding: embeddings.data[i].embedding,
      };
      dataWithEmbeddings.push(formatData);
    }

    saveJSONData("dataWithEmbeddings.json", dataWithEmbeddings);
}

// main()