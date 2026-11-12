import { CreateEmbeddingResponse } from "openai/resources.js";
import { loadData, saveJSONData, generateEmbeddings } from "../data";
import { dotProduct, cosineSimilarity } from "../similarity";

type movieEmbeddingsType = {
  name: string;
  embedding: number[];
};

type Movie = {
  title: string;
  description: string;
};

async function saveMovieEmbeddedFile() {
  const movies  = loadData<Movie[]>("assignment/movieList.json");
  const emb = await generateEmbeddings(movies.map((a) => a.description));

  const movieWithEmbeddings: movieEmbeddingsType[] = [];

  for (let i = 0; i < movies.length; i++) {
    movieWithEmbeddings.push({
      name: movies[i].title,
      embedding: emb.data[i].embedding,
    });
  }

  saveJSONData("movieWithEmbeddings.json", movieWithEmbeddings);
}

async function main() {
  await saveMovieEmbeddedFile();

  setTimeout(() => {
    console.log("save file.........................");
  }, 1000);

  const loadMovieFile = loadData<movieEmbeddingsType[]>(
    "movieWithEmbeddings.json",
  );

//   const keySearch = "feel good movie";
  const keySearch = "Thriller movies";

  const emb = await generateEmbeddings(keySearch);

  const simialarities: {
    name: string;
    similarity: number;
  }[] = [];

  for (const movie of loadMovieFile) {
    const similarity = cosineSimilarity(movie.embedding, emb.data[0].embedding);
    simialarities.push({
      name: movie.name,
      similarity,
    });
  }

  console.log("simialarities", simialarities.sort((a,b) => b.similarity - a.similarity).slice(0,4));
}

main();
