const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// RapidAPI Credentials (replace with your API key)
const RAPID_API_KEY = "YOUR_API_KEY_HERE";  
const RAPID_API_HOST = "youtube-mp36.p.rapidapi.com"; 

app.get("/download", async (req, res) => {
  const videoId = req.query.id;

  try {
    const response = await axios.get(`https://${RAPID_API_HOST}/dl?id=${videoId}`, {
      headers: {
        "X-RapidAPI-Key": RAPID_API_KEY,
        "X-RapidAPI-Host": RAPID_API_HOST,
      },
    });

    res.json(response.data);
  } catch (error) {
    res.json({ error: "Something went wrong!" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
