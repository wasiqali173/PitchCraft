import React from "react";
import IdeaForm from "./IdeaForm";

export default function Home({ user }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10">
      <div className="container mx-auto px-4">
        {user ? (
          <IdeaForm />
        ) : (
          <div className="max-w-md mx-auto text-center bg-white p-8 rounded-xl shadow-lg mt-16">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-4">
              Unleash Your Startup Idea!
            </h2>
            <p className="text-gray-600 mb-6">
              Please log in to generate professional startup pitches using AI.
            </p>
            <a
              href="/login"
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700"
            >
              Login Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
