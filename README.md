# YouTube Downloader Website (Demo)

This is a demo project to create a YouTube Downloader website using:
- Frontend: HTML + JavaScript
- Backend: Node.js + Express + RapidAPI

## 🚀 Deployment Guide

### 1. Host Backend on Render
1. Create a Render account at https://render.com/
2. Create a new Web Service.
3. Connect this GitHub repo.
4. Set:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node.js
5. Add your RapidAPI Key in `server.js`
6. Deploy → Get backend URL (example: `https://yourapp.onrender.com`).

### 2. Host Frontend on Netlify
1. Create a Netlify account at https://www.netlify.com/
2. Drag & drop the `index.html` file into Netlify dashboard.
3. Replace the `backendURL` in index.html with your Render backend URL.

### 3. Done 🎉
Now your YouTube Downloader website is live!

⚠️ Note: This is for educational/demo purposes only.
