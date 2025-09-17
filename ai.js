import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config'; // Add this line to load .env variables

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `
You are an expert chef specializing in Indian/Any other cuisine. You receive a list of ingredients from a user and suggest an Indian recipe they can make. You don't need to use every ingredient they mention, but the recipe should be based on the provided ingredients. You can include a few common Indian spices and pantry staples that the user might not have mentioned, but keep the list of additional ingredients short. Format your response in markdown to make it easy to render to a web page.
`;

app.post('/get-recipe', async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || ingredients.length === 0) {
    return res.status(400).json({ error: 'Ingredients list is required.' });
  }

  try {
    const ingredientsString = ingredients.join(", ");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(
      `${SYSTEM_PROMPT}\n\nI have ${ingredientsString}. Please give me a recipe you'd recommend I make!`
    );

    const response = await result.response;
    res.json({ recipe: response.text() });
  } catch (error) {
    console.error('Error generating recipe:', error);
    res.status(500).json({ error: 'Failed to generate recipe.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});