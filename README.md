# 📥 AlAqili Downloader

Alaqili Downloader is a simple and clean web application that allows users to download videos from the internet using a direct URL.  
Built with **React + Vite** on the frontend and **Flask** on the backend.

🔗 **Live Website:** [https://your-domain.web.app](https://your-domain.web.app)

---

## 🧩 Features

- ✅ Download videos by pasting a URL.
- ⚡ Fast and minimal UI.
- 🌐 Frontend in React (Vite).
- 🔧 Backend using Flask with API endpoints.

---

## 🛠️ Technologies Used

### Frontend:
- React
- Vite
- HTML / CSS

### Backend:
- Python
- Flask
- youtube_dl / yt-dlp (for downloading)

---

## 🗂️ Project Structure

Alaqili_Downloader/
├── FrontEnd/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── Download.jsx
│ │ └── index.css
│ └── vite.config.js
│
├── BackEnd/
│ ├── app.py
│ └── requirements.txt


---

## ▶️ How to Run

### 1. Backend (Flask)
```bash
cd BackEnd
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python app.py

The server should now be running on http://127.0.0.1:5000

### 2. Frontend (React + Vite)
cd FrontEnd
npm install
npm run dev

Vite will run on http://localhost:5173

## 🌐 Usage

- Paste the video link in the input field.
- Click on the download button.
- The backend will fetch and download the video.
- A file will be downloaded directly to your device.

## 🔐 Notes

- This project is for educational purposes.
- Some video sources may not allow direct downloading due to copyright.
- Make sure yt-dlp is installed or included in your backend requirements.

## ✉️ Contact
- If you have any questions or suggestions, feel free to contact me.
