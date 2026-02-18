
import { GoogleGenAI, Type } from "@google/genai";
import { SearchParams, TripPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TRIP_PLAN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING },
    country: { type: Type.STRING },
    currency: { type: Type.STRING },
    departureDate: { type: Type.STRING },
    returnDate: { type: Type.STRING },
    flightPrice: { type: Type.NUMBER },
    flightBookingUrl: { type: Type.STRING },
    hotelName: { type: Type.STRING },
    hotelPrice: { type: Type.NUMBER },
    hotelBookingUrl: { type: Type.STRING },
    sightseeingCost: { type: Type.NUMBER },
    foodCost: { type: Type.NUMBER },
    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          activities: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["day", "activities"]
      }
    },
    summary: { type: Type.STRING },
    totalCost: { type: Type.NUMBER }
  },
  required: [
    "destination", "country", "currency", "departureDate", "returnDate",
    "flightPrice", "flightBookingUrl", "hotelName", "hotelPrice",
    "hotelBookingUrl", "sightseeingCost", "foodCost", "itinerary", "summary", "totalCost"
  ]
};

export const findThriftTrip = async (params: SearchParams): Promise<TripPlan[]> => {
  const prompt = `
    You are a professional travel researcher. Find the 3 absolute CHEAPEST international vacation pairings departing from ${params.origin}.
    
    TRAVEL PARAMETERS:
    - Search Window: ${params.startDate} to ${params.endDate}
    - Required Stay: Approximately ${params.stayDays} days
    - Passengers: ${params.passengers}
    - Currency: Use local currency of ${params.origin}
    
    STRICT SEARCH INSTRUCTIONS:
    1. USE GOOGLE SEARCH to find real-time round-trip flight deals on Google Flights for the given origin and dates. Look for the lowest price possible.
    2. For the discovered flight dates, find the cheapest highly-rated hotel in that destination via Google Hotels.
    3. Calculate total cost for ALL travelers including food and recreational activities.
    
    BOOKING LINKS (CRITICAL):
    - "Book Flight" link must be a Google Flights query: https://www.google.com/travel/flights?q=Flights%20to%20[DESTINATION]%20from%20[ORIGIN]%20on%20[DEPARTURE_DATE]%20returning%20[RETURN_DATE]
    - "Book Hotel" link must be a Google Hotels query: https://www.google.com/travel/hotels?q=hotels%20in%20[DESTINATION]%20from%20[DEPARTURE_DATE]%20to%20[RETURN_DATE]
    
    Ensure dates provided in the JSON are the ones with the cheapest fares found.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: TRIP_PLAN_SCHEMA
      }
    }
  });

  try {
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as TripPlan[];
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Deal search timed out. Try slightly different dates.");
  }
};
