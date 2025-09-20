import fs from "fs";
import { TranslationServiceClient } from "@google-cloud/translate";

import "dotenv/config";

const client = new TranslationServiceClient({
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
});

const projectId = process.env.GOOGLE_PROJECT_ID;
const location = process.env.GOOGLE_LOCATION || "global";
const batchSize = 50;

function sanitizeText(str) {
  return str
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function translateBatch(texts, target = "th") {
  const request = {
    parent: `projects/${projectId}/locations/${location}`,
    contents: texts,
    mimeType: "text/plain",
    targetLanguageCode: target,
  };

  const [response] = await client.translateText(request);
  return response.translations.map((t) => t.translatedText);
}

async function run() {
  const data = JSON.parse(fs.readFileSync("ai_text.json", "utf8"));

  data.forEach((item) => {
    item.text = sanitizeText(item.text);
  });

  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    const texts = batch.map((item) => item.text);

    try {
      const translations = await translateBatch(texts, "th");
      translations.forEach((translatedText, idx) => {
        batch[idx].translated = translatedText;
        console.log(`✅ ${batch[idx].text} → ${translatedText}`);
      });
    } catch (err) {
      console.error("❌ Batch translation failed:", err.message);
      batch.forEach((item) => (item.translated = null));
    }
  }

  fs.writeFileSync(
    "ai_text_translated.json",
    JSON.stringify(data, null, 2),
    "utf8"
  );
  console.log("💾 Saved ai_text_translated.json");
}

run().catch((err) => console.error("Fatal error:", err));
