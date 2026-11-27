import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
\import { ChatPromptTemplate } from "@langchain/core/prompts";
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const model = new ChatOpenAI({
  model: "gpt-4o",
});


async function langchainWebLoader() {
  const question = "which method returns writable stream?";

  /* 
        CheerioWebBaseLoader downloads a web page and converts its HTML text 
        into LangChain Document objects
        LangChain Document is a simple object containing a piece of text and information describing that text.
  */
  const webLoader = new CheerioWebBaseLoader(
    "https://cheerio.js.org/docs/basics/loading/",
  );

  const docs = await webLoader.load();

  // Splits the doc
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 200, // each chunk contains 200 characters
    chunkOverlap: 100,
  });

  const splittedDocs = await splitter.splitDocuments(docs);

  const vectorStore = new MemoryVectorStore(new OpenAIEmbeddings());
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
