import { random, pipeline } from "@huggingface/transformers";

function pickRandomNumber() {
  const result = random.random();
  console.log("result", result);
}

// pickRandomNumber()

async function embedder() {
  /* 
     feature-extraction" is the task type. It tells the Transformers library
     to convert text into numerical vectors called embeddings.

     all-MiniLM-L6-v2 -> the resulting sentence embedding normally contains 384 numbers.
     */
  const embedder = await pipeline(
    "feature-extraction",
    "Xenova/all-MiniLM-L6-v2",
  );

  // pooling -> convert token vectors to one vector for whole sentence
  // normalize: makes vector easier to compare using cosine similarity
  const result = await embedder("First local embeddings", {
    pooling: "mean",
    normalize: true,
  });

  console.log("result", result);
}

// embedder();

async function textToTextGeneration() {
  const generator = await pipeline(
    "text2text-generation",
    "Xenova/flan-t5-small",
  );

  const result = await generator(
    "Give me a list of good book recommondation with a few lines of summary",
    {
      max_new_tokens: 200,
      temperature: 0.5,
      repetition_penalty: 2.0,
    },
  );

  console.log("result", result);
}

textToTextGeneration();
