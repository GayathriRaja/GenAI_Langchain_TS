import OpenAI, { toFile } from "openai";
import { createReadStream, writeFileSync } from "fs";

const openai = new OpenAI();

async function generateFreeImage() {
  const response = await openai.images.generate({
    prompt: "A photo of sunsrise in morning",
    model: "gpt-image-1-mini",
    // style: 'natural',
    size: "1024x1024",
    n: 1,
    quality: "medium",
  });

  const rawImgae = response.data?.[0].b64_json;
  if (rawImgae) {
    writeFileSync("sunrise.png", Buffer.from(rawImgae, "base64"));
  }
}

// generateFreeImage();

async function generateAdvancedImage() {
  const response = await openai.images.generate({
    prompt: "A photo of solar system with good clarity",
    model: "gpt-image-2.5-sunburst",
    // style: 'natural',
    size: "1536x1024",
    n: 1,
    quality: "high",
  });

  const rawImgae = response.data?.[0].b64_json;
  if (rawImgae) {
    writeFileSync("solar-system.png", Buffer.from(rawImgae, "base64"));
  }
}

// generateAdvancedImage()

async function generateEditedImage() {
  const image = await toFile(
    createReadStream("solar-system.png"), // reads the file gradually in small pieces
    "solar-system.png",
    { type: "image/png" },
  );
  const response = await openai.images.edit({
    model: "gpt-image-2.5-sunburst",
    image, 
    prompt: "Highlight saturn with moons",
  });

  const rawImgae = response.data?.[0].b64_json;
  if (rawImgae) {
    writeFileSync("solar-system-edited.png", Buffer.from(rawImgae, "base64"));
  }
}

generateEditedImage();
