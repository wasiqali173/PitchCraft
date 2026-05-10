import React from "react";
import toast from "react-hot-toast";
import { jsPDF } from "jspdf";

export default function PitchCard({ pitchData }) {
  if (!pitchData) return null;

  const {
    name,
    tagline,
    pitch,
    problem,
    solution,
    logo_suggestion,
    palette,
    generated_code_html,
  } = pitchData;

  const primary = palette?.primary || "#2563EB";
  const secondary = palette?.secondary || "#1E40AF";

  // Copy generated HTML code
  const handleCopyCode = () => {
    if (!generated_code_html) {
      toast.error("No code available to copy!");
      return;
    }

    navigator.clipboard.writeText(generated_code_html);
    toast.success("✅ Code copied to clipboard!");
  };


  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    let y = 40;

    // Title
    doc.setFontSize(20);
    doc.setTextColor(primary);
    doc.text(name || "Unnamed Startup", 40, y);
    y += 25;

   
    if (tagline) {
      doc.setFontSize(12);
      doc.setTextColor(50);
      doc.text(`"${tagline}"`, 40, y);
      y += 25;
    }

    // Helper function to add sections
    const addTextBlock = (title, text) => {
      if (!text) return;

      // New page if needed before title
      if (y > 720) {
        doc.addPage();
        y = 40;
      }

      // Section title
      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.text(title, 40, y);
      y += 18;

      // Section content
      doc.setFontSize(12);
      doc.setTextColor(80);

      const lines = doc.splitTextToSize(text, 500);
      doc.text(lines, 60, y);

      y += lines.length * 14 + 20;
    };

    // Add pitch sections
    addTextBlock("Pitch:", pitch);
    addTextBlock("Problem:", problem);
    addTextBlock("Solution:", solution);
    addTextBlock("Logo Suggestion:", logo_suggestion);

    // Add colors
    if (y > 720) {
      doc.addPage();
      y = 40;
    }

    doc.setFontSize(12);
    doc.setTextColor(50);
    doc.text(`Primary Color: ${primary}`, 40, y);
    y += 18;

    doc.text(`Secondary Color: ${secondary}`, 40, y);
    y += 30;

    // Add generated HTML code
    if (generated_code_html) {
      if (y > 700) {
        doc.addPage();
        y = 40;
      }

      doc.setFontSize(15);
      doc.setTextColor(0, 100, 0);
      doc.text("Generated HTML Code:", 40, y);
      y += 20;

      doc.setFontSize(9);
      doc.setTextColor(50);

      const codeLines = doc.splitTextToSize(generated_code_html, 500);

      codeLines.forEach((line) => {
        if (y > 760) {
          doc.addPage();
          y = 40;
        }

        doc.text(line, 40, y);
        y += 12;
      });
    }

    // Save PDF
    doc.save(`${name || "pitch"}.pdf`);

    toast.success("📄 PDF downloaded successfully!");
  };

  return (
    <div className="mt-8 border border-gray-200 rounded-xl p-6 shadow-xl bg-white text-gray-800 transition-all hover:shadow-2xl">
      <h2
        className="text-3xl font-extrabold pb-2"
        style={{ color: primary }}
      >
        {name || "Unnamed Startup"}
      </h2>

      {tagline && (
        <h3 className="text-lg italic text-gray-600 mb-4">“{tagline}”</h3>
      )}

      <div className="space-y-3">
        {pitch && (
          <p>
            <strong>The Pitch:</strong> {pitch}
          </p>
        )}

        {problem && (
          <p>
            <strong>Problem:</strong> {problem}
          </p>
        )}

        {solution && (
          <p>
            <strong>Solution:</strong> {solution}
          </p>
        )}

        {logo_suggestion && (
          <p>
            <strong>Logo Idea:</strong> {logo_suggestion}
          </p>
        )}
      </div>

      {palette && (
        <div className="mt-4 flex flex-wrap gap-3">
          <span
            className="p-2 rounded text-white text-sm font-medium"
            style={{ backgroundColor: primary }}
          >
            Primary: {primary}
          </span>

          <span
            className="p-2 rounded text-white text-sm font-medium"
            style={{ backgroundColor: secondary }}
          >
            Secondary: {secondary}
          </span>
        </div>
      )}

      {generated_code_html && (
        <div className="mt-6 border-t pt-4">
          <h4 className="font-bold text-green-700 mb-2">
            Generated Code (HTML)
          </h4>

          <pre className="bg-gray-900 text-green-300 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap text-sm">
            {generated_code_html}
          </pre>

          <div className="flex flex-wrap gap-3 mt-3">
            <button
              onClick={handleCopyCode}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm cursor-pointer font-medium transition"
            >
              📋 Copy Code
            </button>

            <button
              onClick={handleDownloadPDF}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm cursor-pointer font-medium transition"
            >
              📄 Download as PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}