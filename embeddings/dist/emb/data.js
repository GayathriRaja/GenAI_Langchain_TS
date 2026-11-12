"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const openai_1 = __importDefault(require("openai"));
const openai = new openai_1.default();
/*
    Embeddings -> It will convert text or sentance into list of number
    The complete list forms mathematical pattern represenating a sentence meaning.
    That pattern is compared with another complete pattern to calculate how simialr the two meanings
    are.

    text-embedding-3-small -> default -> 1,536 dimensions(Basically the sentence is
    converted to list of number pattern with this many dimesions)

    Example: "JAVSCTIPT" -> [0.11, 0.67, 0.32, ...........................................]

    It uses Cosine similarity

    Ranges between -1 to 1,
    1 -> same direction, very similar
    0.5 -> somewhat similar
    0 -> unrelated directions
    -1 -> completely Opposite directions
*/
async function generateEmbeddings(input) {
    const response = await openai.embeddings.create({
        input: input,
        model: "text-embedding-3-small",
    });
    console.log("response", response.data[0].embedding);
    return response.data[0].embedding;
}
generateEmbeddings("JS is a scripting language");
