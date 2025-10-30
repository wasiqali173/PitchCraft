import React, { useEffect, useState } from "react";
import { db, auth } from "../config/firebase";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function MyPitches() {
  const [pitches, setPitches] = useState([]);

  const fetchPitches = async () => {
    const user = auth.currentUser;
    if (!user) return console.log("⚠️ No user found");

    const q = query(collection(db, "pitches"), where("userId", "==", user.uid));
    const snapshot = await getDocs(q);
    const list = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
    setPitches(list);
  };

  useEffect(() => {
    fetchPitches();
  }, []);

 const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this pitch?");
  if (!confirmDelete) return; 

  try {
    await deleteDoc(doc(db, "pitches", id));
    toast.success("Pitch deleted successfully ✅");
    fetchPitches(); // 🔁 Refresh list
  } catch (err) {
    console.error("Error deleting pitch:", err);
    toast.error("Failed to delete pitch. Please try again.");
  }
};


  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-xl shadow-md mt-8">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">My Pitches</h2>

      {pitches.length === 0 ? (
        <p className="text-gray-600 text-center">No pitches yet 😅</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {pitches.map((p) => (
            <div key={p.id} className="border p-4 rounded-lg bg-gray-50 shadow-sm">
              <h3 className="font-semibold text-lg">{p.idea}</h3>
              <p className="text-sm text-gray-500 mb-2">{p.industry}</p>
              <p className="text-gray-700 line-clamp-4">{p.pitch}</p>
              <button
                onClick={() => handleDelete(p.id)}
                className="mt-3 bg-red-500 text-white px-3 py-1 cursor-pointer rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
