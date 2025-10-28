import React from "react";

export default function PitchCard({ pitchData }) {
  const { name, tagline, pitch, problem, solution, logo_suggestion, palette, generated_code_html } = pitchData;
  if (!pitchData || !palette?.primary) return null;

  const hasCode = generated_code_html && generated_code_html.length > 10;

  return (
    <div className="mt-10 border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xl bg-white text-gray-800 transition-all duration-300 hover:shadow-2xl">
      <h2 className="text-3xl font-extrabold pb-3 mb-4" style={{ color: palette.primary }}>
        {name}
      </h2>
      <h3 className="text-xl italic text-gray-600 mb-4 text-center">"{tagline}"</h3>

      <div className="space-y-3 text-base leading-relaxed">
        <p><strong className="text-blue-700">The Pitch:</strong> {pitch}</p>
        <p><strong className="text-blue-700">Problem:</strong> {problem}</p>
        <p><strong className="text-blue-700">Solution:</strong> {solution}</p>
        <p><strong className="text-blue-700">Logo Idea:</strong> {logo_suggestion}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="px-3 py-1 rounded text-white text-sm font-medium" style={{ backgroundColor: palette.primary }}>
          Primary: {palette.primary}
        </span>
        <span className="px-3 py-1 rounded text-white text-sm font-medium" style={{ backgroundColor: palette.secondary }}>
          Secondary: {palette.secondary}
        </span>
      </div>

      {hasCode && (
        <div className="mt-6 border-t pt-4">
          <h4 className="font-bold text-green-700 mb-2">Generated Code (HTML)</h4>
          <pre className="bg-gray-900 text-green-300 p-4 rounded overflow-x-auto whitespace-pre-wrap text-sm">
            {generated_code_html}
          </pre>
        </div>
      )}
    </div>
  );
}
