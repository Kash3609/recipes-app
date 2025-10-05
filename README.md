# Recipes App
A full-featured recipes management app using Node.js, Express, and MongoDB. Features add, search, view, and delete recipes with a responsive frontend.

**Tech Stack**  
Node.js + Express (backend)  
Mongoose (MongoDB ODM)  
HTML/CSS/JS (vanilla frontend)  
MongoDB Atlas (database)  
Nodemon (dev server)

**Setup**  
Clone repo: `git clone <your-repo-url>`  
Install: `npm install`  
Add .env: `MONGODB_URI=your_mongodb_connection_string`  
Run: `npm run dev`

**Features**  
- Add recipes (name, comma-separated ingredients, instructions) with auto-defaults (prep: 20 min, cook: 30 min, servings: 4)  
- View recipes in cards (details, added date)  
- Search by name or ingredients (real-time client-side filter)  
- Delete recipes (confirm + API call)  
- Responsive UI (mobile-friendly with icons)  
- Error handling & validation (required fields, cast errors fixed)  

**API**  
Uses REST endpoints on `/api/recipes` (base: http://localhost:5000)  
- POST /: Create recipe  
- GET /: Get all (?search=query for filter)  
- GET /:id: Get one  
- PUT /:id: Update  
- DELETE /:id: Delete  
MongoDB for storage – free Atlas setup.

**Deploy**  
Built with Express – `npm run build` not needed (server-based). Deploy to Render/Heroku: Push code, set env vars (MONGODB_URI), run `npm start`. 