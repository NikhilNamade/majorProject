const vision = require("@google-cloud/vision");
const path = require("path");
const fs = require("fs");

const keyPath = path.resolve(__dirname, "../vision-key.json");
const client = new vision.ImageAnnotatorClient({ keyFilename: keyPath });

const extractText = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imagePath = req.file.path;
    console.log("📸 File saved at:", imagePath);

    // ✅ Extract text using Vision API
    const [result] = await client.textDetection(imagePath);
    const text = result.fullTextAnnotation?.text || "";

    console.log("🧾 Extracted Text:\n", text);

    // Optional: delete after processing
    // fs.unlinkSync(imagePath);
    const lines = text
    .split(/\r?\n+/)                     // split by newline
    .map(line => line.trim())            // remove spaces
    .filter(line => line.length > 0)     // remove empty
    .flatMap(line => {
      // If line contains a colon, split it into two separate values
      if (line.includes(":")) {
        const [key, value] = line.split(":").map(s => s.trim());
        return [key, value];
      }
      return [line.replace(/^:|:$/g, "").trim()];
    });
    res.json({lines});
  } catch (err) {
    console.error("❌ OCR Error:", err);
    res.status(500).json({ message: "OCR failed", error: err.message });
  }
};

module.exports = { extractText };
