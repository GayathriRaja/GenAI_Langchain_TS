# GenAI Langchain TS

A TypeScript-based project for building GenAI applications with LangChain.

## Overview

This project is intended to serve as a starting point for developing generative AI workflows, prompt pipelines, retrieval-augmented generation (RAG) experiences, or agent-driven applications using LangChain in TypeScript.

## Features

- TypeScript setup for modern JavaScript tooling
- LangChain integration for LLM-based application development
- Easy extension for prompts, chains, tools, and memory
- Ready for local experimentation or deployment to a web app or API

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js 18+
- npm or pnpm
- A valid LLM provider API key (for example OpenAI, Anthropic, or other supported providers)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up environment variables:

   Create a `.env` file in the project root and add your required configuration, for example:

   ```bash
   OPENAI_API_KEY=your_api_key_here
   ```

3. Start the application:

   ```bash
   npm run dev
   ```

## Common Scripts

Add these scripts in your `package.json` if needed:

```json
{
  "scripts": {
    "dev": "ts-node src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

## Project Structure

```text
.
├── src/
│   ├── index.ts
│   ├── config/
│   ├── chains/
│   ├── agents/
│   └── services/
├── .env
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## Example Use Cases

- Chatbots and virtual assistants
- RAG applications with document retrieval
- Agentic workflows with tools and memory
- AI-powered automation and summarization

## Contributing

Contributions are welcome. Feel free to open issues or submit pull requests with improvements, fixes, or new features.

## License

This project is provided under an appropriate open-source license. If no license is specified, add one before publishing or sharing the project publicly.


<!-- Project commands to install packages -->

npm init -y
npm i openai
npm start
npm i -D typescript ts-node @types/node
<!-- if ts-node is not getting recognized
Press Ctrl+Shift+P.
Type TypeScript: Restart TS Server.
Press Enter.
 -->
npm install -D typescript@5.9.3 ts-node @types/node
npm  install tiktoken




<!-- if any corrupt node modules installed -->
Remove-Item -Recurse -Force node_modules
npm install
npm start

<!-- Launch debugger -->
launch.json

<!-- Vector Database and embeddings -->
install docker desktop globally -> start it
docker pull chromadb/chroma
<!-- (GIVE DIFFERENT NAME IF ALREADY EXIST) -->
docker run -d --name chroma -p 8000:8000 chromadb/chroma
<!-- (CHECK IF ITS WORKING) -->
http://localhost:8000/api/v2/heartbeat

npm i chromadb
npm i @chroma-core/default-embed
npm install @chroma-core/openai
npm install @pinecone-database/pinecone

http://localhost:8000/api/v2/tenants/default_tenant/databases/default_database/collections
http://localhost:8000/docs/


<!-- Langchain -->
npm i langchain
npm install @langchain/openai
npm install @langchain/
npm install @langchain/classic @langchain/core
npm install @langchain/community cheerio --legacy-peer-deps
npm install @langchain/textsplitters --legacy-peer-deps
npm install pdf-parse@1.1.1 --save-exact --legacy-peer-deps
npm install chromadb --legacy-peer-deps


<!-- Hugging Face -->
npm i @huggingface/inference
npm install @huggingface/transformers