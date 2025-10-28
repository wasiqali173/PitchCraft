import React, { useState } from "react";
import Loader from "../components/Loader";
import PitchCard from "../components/PitchCard";
import { db } from "../config/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { pitchSchema } from "../utils/pitchSchema";
import toast from "react-hot-toast";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

export default function IdeaForm({ user }) {
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("");
  const [tone, setTone] = useState("Professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("⚠️ Please login first!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Improved system instruction for full HTML generation
      const systemPrompt = `
      You are an expert startup pitch & prototype generator.
      Return only valid JSON according to schema.
      If the idea includes words like "website", "app", "web application", "sound", or "music",
      then the "generated_code_html" field must contain a COMPLETE single-file HTML code
      (with <html>, <head>, <body>, Tailwind CDN, and inline JS if needed).
      For sound/music ideas, include Tone.js CDN.
      If unrelated, leave "generated_code_html" empty ("").
      `;

      const payload = {
        contents: [{ parts: [{ text: `Idea: "${idea}", Industry: "${industry}"` }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 8192,
          responseSchema: pitchSchema,
        },
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("API request failed");

      const data = await response.json();
      const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
      const generated = JSON.parse(textContent);

      setResult(generated);

      
      const safeId = idea.trim().replace(/\s+/g, "_").toLowerCase();
      const pitchRef = doc(db, "pitches", safeId);

      await setDoc(pitchRef, {
        userId: user.uid,
        idea,
        tagline: generated.tagline || "",
        pitch: generated.pitch || "",
        problem: generated.problem || "",
        solution: generated.solution || "",
        industry,
        tone,
        createdAt: serverTimestamp(),
      });

      toast.success("✅ Pitch saved successfully!");
    } catch (err) {
      console.error("❌ Error generating pitch:", err);
      toast.error("Failed to generate pitch. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-xl mt-10 mb-10 transition-all duration-300 hover:shadow-2xl">
      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-700 text-center mb-6">
        🚀 Pitch Generator
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Your startup idea (e.g. AI-powered music app)"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required
        />

        <input
          type="text"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="Industry (e.g. Fintech, AI, HealthTech)"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          required
        />

        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
        >
          <option>Professional</option>
          <option>Casual</option>
          <option>Creative</option>
          <option>Friendly</option>
        </select>

        <button
          disabled={loading}
          className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-all duration-300 ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? (
            <div className="flex justify-center items-center">
              <Loader />
              <span className="ml-2">Generating...</span>
            </div>
          ) : (
            "Generate Pitch"
          )}
        </button>
      </form>

      {result && <PitchCard pitchData={result} />}
    </div>
  );
}
