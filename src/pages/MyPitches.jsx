import React, { useEffect, useState } from "react";
import { db, auth } from "../config/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import toast from "react-hot-toast";
import PitchCard from "../components/PitchCard";

export default function MyPitches() {
  const [pitches, setPitches] = useState([]);
  const [selectedPitch, setSelectedPitch] = useState(null);

  // Fetch user's pitches
  const fetchPitches = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const q = query(
        collection(db, "pitches"),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      const list = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setPitches(list);
    } catch (error) {
      console.error("Error fetching pitches:", error);
      toast.error("Failed to load pitches");
    }
  };

  useEffect(() => {
    fetchPitches();
  }, []);

  // Delete pitch
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this pitch?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "pitches", id));
      toast.success("Pitch deleted successfully ✅");

     
      if (selectedPitch?.id === id) {
        setSelectedPitch(null);
      }

      fetchPitches(); // Refresh list
    } catch (err) {
      console.error("Error deleting pitch:", err);
      toast.error("Failed to delete pitch. Please try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Page Title */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-2">My Pitches</h2>
        <p className="text-gray-600">
          Yahan aap apni tamam generated startup pitches dekh sakte hain.
        </p>
      </div>

      {/* Empty State */}
      {pitches.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-10 text-center">
          <p className="text-gray-600 text-lg">No pitches yet 😅</p>
        </div>
      ) : (
        <>
          {/* Pitch List */}
          <div className="grid md:grid-cols-2 gap-6">
            {pitches.map((p) => (
              <div
                key={p.id}
                className="border p-5 rounded-xl bg-white shadow-md hover:shadow-lg transition"
              >
                <h3 className="font-bold text-xl text-blue-700 mb-2">
                  {p.name || p.idea || "Untitled Startup"}
                </h3>

                {p.tagline && (
                  <p className="italic text-gray-500 mb-2">“{p.tagline}”</p>
                )}

                <p className="text-sm text-gray-500 mb-3">{p.industry}</p>

                <p className="text-gray-700 line-clamp-3">
                  {p.pitch || "No pitch description available."}
                </p>

                <div className="flex gap-3 mt-4">
                  {/* View Details */}
                  <button
                    onClick={() => setSelectedPitch(p)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md cursor-pointer"
                  >
                    👁️ View Details
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md cursor-pointer"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Pitch Details */}
          {selectedPitch && (
            <div className="mt-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-green-700">
                  📄 Pitch Details
                </h3>

                <button
                  onClick={() => setSelectedPitch(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md cursor-pointer"
                >
                  ✖ Close
                </button>
              </div>

              {/* Reuse existing PitchCard component */}
              <PitchCard pitchData={selectedPitch} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
