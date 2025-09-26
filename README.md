📱 Restaurant Review Mobile App

A simple mobile app built with React Native + TypeScript (Expo) to browse restaurants, read reviews, and write new ones.
This project was developed as a Frontend Challenge, focusing on mobile UI, state management, API integration, and clean code organization.

✨ Features

📋 List restaurants with name, cuisine, and average rating

🔍 Search restaurants by name or cuisine type

⭐ View restaurant details with existing reviews

✍️ Write new reviews with 1–5 star ratings

🔄 Pull-to-refresh restaurant list

💾 Offline persistence with AsyncStorage

🌗 Dark mode toggle (with system default support)

⏳ Loading indicators during API calls

🔁 Auto-refresh when app returns to foreground

🛠 Tech Stack

React Native
 + Expo

TypeScript

React Navigation
 (stack navigation)

Axios
 for API calls

AsyncStorage
 for local persistence

JSON Server
 (mock backend)

📂 Project Structure
restaurant-review/
│── mock/
│   └── db.json         # Mock API data
│
│── src/
│   ├── api/            # API integration (axios instance)
│   ├── components/     # Reusable UI components
│   ├── navigation/     # App navigation stack
│   ├── screens/        # Screens: list, details, write review
│   ├── theme/          # ThemeProvider with dark mode
│   └── App.tsx         # App entry point
│
├── package.json
└── README.md

🚀 Getting Started
1. Clone repository
git clone https://github.com/willianglb/atena-tech-challenge-react.git
cd atena-tech-challenge-react

2. Install dependencies
npm install

3. Run mock backend

Install JSON Server globally (if not already installed):

npm install -g json-server


Start the mock API:

json-server --watch mock/db.json --port 4000


API will be available at:
👉 http://localhost:4000/restaurants

4. Start the Expo app
npm start


Scan the QR code with Expo Go app on your device, or run in emulator.

⚙️ Configuration

The API base URL is defined in:
src/api/index.ts

Default:

baseURL: "http://localhost:4000"


If using a real backend, update this value accordingly.

📸 Screens (demo flow)

Restaurant List → shows restaurants + search bar

Restaurant Details → displays details and reviews

Write Review → form to submit a new review

🧩 Bonus Features

Dark mode toggle in header

Offline storage of last data with AsyncStorage

Auto-refresh on app foreground

Loading states and error handling

📜 Challenge Notes

This project was built for a frontend challenge with these requirements:

Clean and modular code organization

Simple but clear UI/UX

Use of React Native + TypeScript

Integration with backend API (mock or real)

📬 Submission Info

Name: Willianglb

Email: willian_glbotelho@hotmail.com

GitHub Repository: https://github.com/willianglb/atena-tech-challenge-react

** This readme was written using AI. **
