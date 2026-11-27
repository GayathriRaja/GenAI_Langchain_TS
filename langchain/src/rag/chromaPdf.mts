import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { Chroma } from "@langchain/community/vectorstores/chroma";
// chroma supports ESM-only instead of CommonJS
// so extention changed to .mts and update start command in package.json

const model = new ChatOpenAI({
  model: "gpt-4o",
});

async function langchainWebLoader() {
  const question = "which book has the story based on other planet?";

  // create the loader
  const pdfLoader = new PDFLoader("books.pdf", {
    splitPages: false,
  });
  const docs = await pdfLoader.load();

  // Splits the doc
  const splitter = new RecursiveCharacterTextSplitter({
    separators: [`. \n`],
  });

  const splittedDocs = await splitter.splitDocuments(docs);

  /*
        @param docs — An array of Document instances.
        @param embeddings — An Embeddings instance used to generate embeddings for the documents.
        @param dbConfig — A ChromaLibArgs object containing the configuration for the Chroma database.
        @returns — A promise that resolves with a new Chroma instance.
    */

  const vectorStore = await Chroma.fromDocuments(
    splittedDocs,
    new OpenAIEmbeddings(),
    {
      collectionName: "books",
      url: "http://localhost:8000",
    },
  );
  await vectorStore.addDocuments(splittedDocs);

  const retriver = vectorStore.asRetriever({ k: 2 });

  const getRelevantDocs = await retriver._getRelevantDocuments(question);
  const resultDocs = getRelevantDocs.map((a) => a.pageContent);

  const promt = ChatPromptTemplate.fromMessages([
    ["system", "Fetch details based on the context provide : {context}"],
    ["human", "{input}"],
  ]);

  const chain = promt.pipe(model);

  const response = await chain.invoke({
    context: resultDocs,
    input: question,
  });

  console.log("response", response.content);
}

langchainWebLoader();
