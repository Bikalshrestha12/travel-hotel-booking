"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
// import { Button } from '@/components/ui/button'

export function AIItineraryPlanner() {
  const [tripDetails, setTripDetails] = useState({
    destination: "",
    dates: "",
    interests: "",
    budget: "",
  });
  const [itinerary, setItinerary] = useState("");
  const [loading, setLoading] = useState(false);

  const generateItinerary = async () => {
    setLoading(true);
    try {
      const { text } = await generateText({
        model: openai("gpt-4o"),
        prompt: `Create a premium travel itinerary for: ${tripDetails.destination}, ${tripDetails.dates}, interests: ${tripDetails.interests}, budget: ${tripDetails.budget}. Make it Apple-quality detailed with daily schedules, restaurant recs, activities, and premium experiences.`,
      });
      setItinerary(text);
    } catch (error) {
      console.error("AI Error:", error);
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20"
    >
      <h2 className="text-3xl font-black text-white mb-8">
        ✨ AI Travel Planner
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <input
          placeholder="Destination (e.g., Paris)"
          value={tripDetails.destination}
          onChange={(e) =>
            setTripDetails({ ...tripDetails, destination: e.target.value })
          }
          className="bg-white/20 rounded-2xl p-6 text-xl placeholder-gray-300 border border-white/30"
        />
        <input
          placeholder="Dates (e.g., July 15-20)"
          value={tripDetails.dates}
          onChange={(e) =>
            setTripDetails({ ...tripDetails, dates: e.target.value })
          }
          className="bg-white/20 rounded-2xl p-6 text-xl placeholder-gray-300 border border-white/30"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <input
          placeholder="Interests (food, adventure, culture...)"
          value={tripDetails.interests}
          onChange={(e) =>
            setTripDetails({ ...tripDetails, interests: e.target.value })
          }
          className="bg-white/20 rounded-2xl p-6 text-xl placeholder-gray-300 border border-white/30"
        />
        <input
          placeholder="Budget (luxury, mid-range...)"
          value={tripDetails.budget}
          onChange={(e) =>
            setTripDetails({ ...tripDetails, budget: e.target.value })
          }
          className="bg-white/20 rounded-2xl p-6 text-xl placeholder-gray-300 border border-white/30"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={generateItinerary}
        disabled={loading}
        className="bg-linear-to-r from-blue-500 to-purple-600 text-white px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl"
      >
        {loading ? "✨ Planning..." : "Generate Premium Itinerary"}
      </motion.button>

      {itinerary && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-8 p-8 bg-white/20 rounded-3xl border border-white/30 max-h-96 overflow-y-auto"
          dangerouslySetInnerHTML={{ __html: itinerary.replace(/\n/g, "<br>") }}
        />
      )}
    </motion.div>
  );
}
