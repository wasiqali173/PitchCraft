import React, { useState } from "react";
import Loader from "../components/Loader";
import PitchCard from "../components/PitchCard";
import { db, auth } from "../config/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { pitchSchema } from "../utils/pitchSchema";
import toast from "react-hot-toast";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/` +
  `gemini-2.5-flash:generateContent?key=${apiKey}`;

export default function IdeaForm({ user }) {
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentUser = user || auth.currentUser;

  // Retry logic for Gemini 503 errors
  const fetchWithRetry = async (url, options, retries = 3) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
      const response = await fetch(url, options);

      if (response.ok) {
        return response;
      }

      // Retry only if Gemini returns 503
      if (response.status === 503 && attempt < retries) {
        console.warn(`Gemini busy. Retry ${attempt}/${retries}...`);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        continue;
      }

      throw new Error(`Gemini API Error: ${response.status}`);
    }
  };


  const parseGeminiJSON = (textContent) => {
    try {
      return JSON.parse(textContent);
    } catch {
      const clean = textContent
        .replace(/^```json/i, "")
        .replace(/^```/, "")
        .replace(/```$/, "")
        .trim();

      return JSON.parse(clean);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error("⚠️ Please login first!");
      return;
    }

    if (!apiKey) {
      toast.error("Gemini API key is missing.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const payload = {
        contents: [
          {
            parts: [
              {
                text: `Startup Idea: "${idea}"
Industry: "${industry}"
Generate full startup pitch JSON.`,
              },
            ],
          },
        ],
        systemInstruction: {
          parts: [
            {
              text: `
You are a professional startup pitch generator.
If the idea mentions app, website, AI, prototype, or music,
generate a complete, single-file, valid HTML code inside "generated_code_html".
Include full <html>, <head>, <body> structure and Tailwind CDN.
NEVER cut the HTML short.
Always output valid JSON strictly matching the schema.
Pitch tone should be ${tone}.
              `,
            },
          ],
        },
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: pitchSchema,
          maxOutputTokens: 8192,
          temperature: 0.4,
        },
      };

      const response = await fetchWithRetry(
        API_URL,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
        3
      );

      const data = await response.json();

      const textContent =
        data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

      const generated = parseGeminiJSON(textContent);

      // Show result immediately
      setResult(generated);

      // Save to Firestore
      await addDoc(collection(db, "pitches"), {
        userId: currentUser.uid,
        idea,
        industry,
        tone,
        name: generated.name || idea,
        tagline: generated.tagline || "",
        pitch: generated.pitch || "",
        problem: generated.problem || "",
        solution: generated.solution || "",
        logo_suggestion: generated.logo_suggestion || "",
        palette: generated.palette || {},
        generated_code_html: generated.generated_code_html || "",
        createdAt: serverTimestamp(),
      });

    
      setIdea("");
      setIndustry("");
      setTone("Professional");

      toast.success("🎉 Pitch generated successfully!");
    } catch (err) {
      console.error("❌ Error generating pitch:", err);

      if (err.message?.includes("503")) {
        toast.error(
          "Gemini servers are busy. Please try again in a moment."
        );
      } else {
        toast.error("Something went wrong while generating pitch.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-xl mt-8">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
        Pitch Generator
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Your startup idea (e.g. AI music generator app)"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <input
          type="text"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="Industry (e.g. Fintech, AI, Music Tech)"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option>Professional</option>
          <option>Casual</option>
          <option>Creative</option>
          <option>Friendly</option>
          <option>Investor-focused</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg cursor-pointer font-bold text-white transition-all ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? <Loader /> : "Generate Pitch"}
        </button>
      </form>

      {result && <PitchCard pitchData={result} />}
    </div>
  );
}