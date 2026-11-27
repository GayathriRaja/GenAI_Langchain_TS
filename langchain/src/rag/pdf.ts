import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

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
