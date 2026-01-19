import { GoogleGenerativeAI } from "@google/generative-ai";

function buildInstruction(mode, target, tone) {
  const base = `you are an helpful writing assistant . be clear ,consise and your response should completely . do not add any commentary`;

  if (mode === "summarize") {
    return `${base} summarize this sentence into bullet points`;
  }
  if (mode === "rewrite") {
    return `${base} rewrite this sentence into a ${tone ? tone : "simple"} tone. you should preserve the meaning of the sentence`;
  }
  if (mode === "translate") {
    return `${base} translate this sentence into ${target}. you should preserve the meaning of the sentence and use the name products or brands`;
  }
}

export const openAIController = async (req, res) => {
  try {
    const { input, mode, target, tone } = req.body;

    if (!input?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Input is empty",
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const instruction = buildInstruction(mode, target, tone);
    const prompt = `${instruction}\n\n${input.trim()}`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const output = response.text();

    res.status(200).json({
      success: true,
      output: output,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
