import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not set or has placeholder value.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Simulated active bookings in-memory
const bookings: any[] = [
  {
    id: "GP-89312",
    customerName: "Srinivas Rao",
    phone: "+91 9876543210",
    serviceType: "AC Repair",
    details: "Split AC General Servicing & Filter Cleaning",
    city: "Bengaluru",
    address: "HSR Layout, Sector 3, Block C",
    status: "Technician Assigned",
    technicianName: "Ramesh Kumar (4.9★)",
    scheduledTime: "Today, 4:00 PM - 6:00 PM",
    price: 499,
  },
  {
    id: "GP-41235",
    customerName: "Pooja Sharma",
    phone: "+91 9123456789",
    serviceType: "Electrician",
    details: "Inverter installation & short circuit check",
    city: "Delhi NCR",
    address: "DLF Phase 3, Gurugram",
    status: "Completed",
    technicianName: "Amit Singh (4.8★)",
    scheduledTime: "Yesterday, 11:00 AM",
    price: 649,
  }
];

// Service descriptions and pricing tables
const servicesInfo = {
  ac: {
    title: "AC Repair & Servicing",
    basePrice: "₹349",
    details: "Filter cleaning, gas charging, fan repair, pipe insulation, complete leak detection.",
  },
  plumbing: {
    title: "Plumbing Services",
    basePrice: "₹199",
    details: "Leakage repair, tap/faucet install, washbasin setup, water tank cleaning, clog removal.",
  },
  electrical: {
    title: "Electrical & Appliances",
    basePrice: "₹149",
    details: "Switchboard fix, fan installation, wiring repair, smart home switches, geyser & washing machine service.",
  },
  smarthome: {
    title: "Smart Home & CCTV Automation",
    basePrice: "₹999",
    details: "CCTV security camera setup, smart lock installation, Wi-Fi router setup, smart lighting automation.",
  }
};

// API: Check server health
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// API: Get services data
app.get("/api/services", (req, res) => {
  res.json(servicesInfo);
});

// API: Get bookings
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// API: Create new booking
app.post("/api/book", (req, res) => {
  const { customerName, phone, serviceType, details, city, address, scheduledTime, price } = req.body;

  if (!customerName || !phone || !serviceType || !city) {
    return res.status(400).json({ error: "Missing required booking details." });
  }

  const newBooking = {
    id: `GP-${Math.floor(10000 + Math.random() * 90000)}`,
    customerName,
    phone,
    serviceType,
    details: details || "General Inspection & Repair",
    city,
    address: address || "To be provided upon confirmation",
    status: "Pending Confirmation",
    technicianName: "Auto-Allocating...",
    scheduledTime: scheduledTime || "Within 2 Hours",
    price: price || 299,
  };

  bookings.unshift(newBooking);
  res.status(201).json({ success: true, booking: newBooking });
});

// API: AI Assistant Chat
app.post("/api/chat", async (req, res) => {
  const { message, chatHistory } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const ai = getAI();
    
    // Construct rich system prompt to maintain the Geepy India brand identity
    const systemInstruction = `
You are GEEPY AI (Geepy Home Assistant), the official AI assistant for "GEEPY" - India's Most Trusted Home Service & Technician Network.
Geepy provides expert home services across major Indian cities (Bengaluru, Delhi NCR, Mumbai, Hyderabad, Pune, Chennai, Kolkata, Patna).
Our core service areas are:
1. AC Repair & Servicing: Window/Split, Gas Charging (₹2500 approx), Filter cleaning (₹349), deep servicing (₹699).
2. Plumbing: Drain unclogging (₹249), Tap installation/leak fix (₹199), Water tank cleaning (₹1199).
3. Electrical: Fan repair/install (₹149), Switchboard wiring (₹199), Geyser maintenance (₹499).
4. Smart Home Services: Smart Lock set up (₹1499), CCTV install (₹999), smart lighting integrations (₹799).

Offerings:
- Same-day service in under 2 hours
- Background verified, premium-trained technicians
- transparent flat pricing starting at ₹149
- 30-day service warranty on all jobs

Your personality:
- Friendly, warm, professional, extremely helpful, polite, and uniquely Indian (mix a few Hindi words like 'Namaste', 'Ji', 'Bilkul' naturally, but keep responses in primary English).
- Help users figure out which service they need, calculate an approximate quote, check slots, or handle FAQs.
- Keep answers concise, highly structured (use bullet points), and always invite them to click "Book Service" or provide details for you to assist in booking.

If the user wants to book a service, gather details:
1. Service Type
2. City in India
3. Name & Phone number
Once they express intention, suggest a quote and say: "I can process this booking for you immediately!"
If they provide the details, output a special structured confirmation block at the end of your response with the exact tag [BOOKING_CONFIRMED] followed by JSON details of the booking (e.g., {"service": "AC Repair", "city": "Bengaluru", "price": 349, "details": "..."}).
`;

    // Process chat history into format required by the GoogleGenAI SDK
    // Simple mapping: we'll convert history array to text-based prompt or use generateContent
    let promptText = "";
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((h: any) => {
        const speaker = h.sender === "user" ? "User" : "Geepy AI";
        promptText += `${speaker}: ${h.text}\n`;
      });
    }
    promptText += `User: ${message}\nGeepy AI:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const botReply = response.text || "I am here to help you book premium services at Geepy. What can I do for you today?";
    res.json({ reply: botReply });

  } catch (error: any) {
    console.error("Gemini API Error:", error.message);
    
    // Premium simulation fallback if API key is not yet set up, to guarantee a flawless interactive user experience!
    const mockResponses: { [key: string]: string } = {
      "hi": "Namaste! Welcome to GEEPY, India's most trusted home service network. 🙏 How can I assist you today? I can help you book an AC technician, an expert plumber, or a verified electrician right now!",
      "ac": "AC blowing warm air? No worries, we've got you covered! ❄️\n\nOur certified Geepy AC technicians can perform:\n- Standard servicing: ₹349\n- Split AC Deep Cleaning: ₹699\n- Gas Charging with Leak Fix: ₹2,499\n\nWould you like me to book a technician for you in Bengaluru, Delhi NCR, or Mumbai today?",
      "plumber": "A leaky pipe or clogged drain can be really annoying! 💧 Our expert plumbers start at just ₹199.\n\nServices include:\n- Leak repairing & pipe sealing\n- Tap, faucet, and washbasin installation\n- Clog removal & drain cleaning\n\nShall we schedule a plumber visit for you today?",
      "electrician": "Safety first! ⚡ Our certified Geepy electricians can handle:\n- Switchboard repair & wiring: ₹149\n- Ceiling Fan assembly & installation: ₹199\n- Smart home smart switch configuration: ₹399\n\nWhere in India would you like to schedule this service?",
      "book": "I'd love to help you book a service! Please tell me:\n1. What service you need (e.g., AC Repair, Plumber)\n2. Your City (e.g., Delhi NCR, Bengaluru, Mumbai)\n3. Your Name and Phone Number.\n\nI will organize the nearest top-rated Geepy technician for you in no time! 🚀",
    };

    const lowercaseMsg = message.toLowerCase();
    let reply = "Namaste! I'm your GEEPY digital assistant. I can help you schedule verified plumbers, top AC experts, and electricians in your city instantly! To proceed, you can tell me what service you need or click 'Book Service' above. (Note: Running in premium local assistant mode)";
    
    for (const key of Object.keys(mockResponses)) {
      if (lowercaseMsg.includes(key)) {
        reply = mockResponses[key];
        break;
      }
    }

    res.json({ reply, isMock: true });
  }
});

// Setup Vite Dev Server / Static Assets handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring Vite dev server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static assets from dist folder in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GEEPY Full-stack Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
