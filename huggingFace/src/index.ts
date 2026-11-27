import {InferenceClient} from '@huggingface/inference';


// Transformers.js uses ONNX Runtime to run models in the browser. 

const inference = new InferenceClient(process.env.HF_KEY);

async function embed() {

    // For the first time model might take time to give the response
    const response = await inference.featureExtraction({
      inputs: "convert this text embeddings",
      model: "sentence-transformers/all-MiniLM-L6-v2",
      provider: 'auto'
    });

    console.log("response", response);

}

embed()