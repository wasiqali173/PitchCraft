export const pitchSchema = {
  type: "OBJECT",
  properties: {
    name: { type: "STRING" },
    tagline: { type: "STRING" },
    pitch: { type: "STRING" },
    problem: { type: "STRING" },
    solution: { type: "STRING" },
    logo_suggestion: { type: "STRING" },
    palette: {
      type: "OBJECT",
      properties: {
        primary: { type: "STRING" },
        secondary: { type: "STRING" },
      },
      required: ["primary", "secondary"]
    },
    generated_code_html: { type: "STRING" },
  },
  required: ["name", "tagline", "pitch", "problem", "solution", "palette"]
};
