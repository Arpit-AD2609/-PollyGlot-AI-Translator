# 🦜 PollyGlot AI Translator

An AI-powered translation web application that translates text into multiple languages using a Large Language Model (LLM). The project features a clean, mobile-inspired interface built with HTML, CSS, and JavaScript, while keeping API keys secure through an Express backend.

---


## ✨ Features

- 🌍 Translate text into multiple languages
- 🇫🇷 French
- 🇪🇸 Spanish
- 🇯🇵 Japanese
- 🤖 AI-powered translations
- 🔒 Secure backend (API keys never exposed to the browser)
- ⚡ Fast frontend powered by Vite
- 📱 Mobile-inspired responsive UI

---

## 🛠️ Built With

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)
- Vite

### Backend
- Node.js
- Express.js
- OpenAI SDK
- dotenv
- CORS

---

## 📂 Project Structure

```
PollyGlot-AI-Translator
│
├── assets/
│
├── api/
│   └── translate.js   (the translate route: a Vercel Function, also used by the local server)
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── index.html
├── index.css
├── index.js
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/Arpit-AD2609/PollyGlot-AI-Translator.git
```

Move into the project

```bash
cd PollyGlot-AI-Translator
```

---

## 📦 Install Dependencies

### Frontend

```bash
npm install
```

### Backend

```bash
cd server
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **server** folder.

```env
AI_KEY=YOUR_API_KEY
AI_MODEL=YOUR_MODEL_NAME
AI_URL=YOUR_PROVIDER_BASE_URL
```

Example:

```env
AI_KEY=xxxxxxxxxxxxxxxxxxxx
AI_MODEL=gpt-4.1-mini
AI_URL=https://api.openai.com/v1
```

---

## ▶️ Running the Project

### Start the backend

```bash
cd server
npm run dev
```

Backend runs on:

```
http://localhost:3001
```

---

### Start the frontend

Open another terminal.

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## ⚙️ How It Works

1. User enters text.
2. User selects a target language.
3. Frontend sends the text and language to the Express backend.
4. The backend securely calls the AI API.
5. The translated text is returned as JSON.
6. The frontend updates the interface with the translated result.

---

## 📚 What I Learned

This project helped me gain hands-on experience with:

- Building a responsive UI with HTML & CSS
- DOM manipulation using JavaScript
- Working with asynchronous API requests (`fetch`)
- Creating REST API endpoints with Express
- Using environment variables to protect API keys
- Integrating AI models using the OpenAI SDK
- Configuring a Vite development environment
- Using Git and GitHub for version control

---

## 🔮 Future Improvements

- Support for more languages
- Copy-to-clipboard button
- Translation history
- Text-to-speech support
- Language auto-detection
- Dark mode
- Loading animation while translating

---

## 👨‍💻 Author

**Arpit Devashetti**

GitHub: https://github.com/Arpit-AD2609


---

## ☁️ Deployment (Vercel)

The front end is a static Vite build. The `/api/translate` route is a Vercel Function
(`api/translate.js`), so the API key never reaches the browser.

Set these environment variables in the Vercel project settings:

| Variable | Meaning |
|---|---|
| `AI_KEY` | API key of an OpenAI-compatible provider |
| `AI_URL` | Base URL of the provider's API, e.g. `https://api.openai.com/v1` |
| `AI_MODEL` | Model name to use |

Until they are set, the page loads and the translator answers "not configured yet".

### Safety limits

- Text is limited to 500 characters and the language must be French, Spanish or Japanese.
- Replies are capped at 400 tokens.
- Each visitor can make about 10 translations a minute (best effort: per server instance).
- Set a spending limit on the AI provider account: that is the hard cap on cost.
- The result is shown with `textContent`, so neither the input nor the reply can inject HTML.
