<div align="center">
  <img src="https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <br />
  
  <h1>🌟 CompoundingLife</h1>
  <p><b>Turn self-improvement into a multiplayer game.</b></p>
  
  <p>
    <a href="#live-demo">Live Demo</a> •
    <a href="#key-features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#installation-guide">Installation</a> •
    <a href="#api-endpoints">API</a>
  </p>
</div>

---

## 📖 Project Overview

**CompoundingLife** is a gamified self-improvement platform designed to make personal growth addictive and rewarding. 

**Problem it solves:** Sticking to positive habits and long-term goals can often feel tedious and unrewarding in the short term. People frequently lose motivation before seeing real-life results.

**The Solution:** By applying RPG-style progression systems—including XP rewards, visual streaks, skill trees, and level-ups—to everyday routines, CompoundingLife bridges the gap between short-term effort and long-term mastery. 

**Target Users:** Individuals seeking personal growth, productivity enthusiasts, and anyone who wants to gamify their life and stay accountable to their goals.

---

## 🚀 Live Demo

* **Frontend Deployment:** [https://compoundinglife.vercel.app](#) *(Placeholder link)*
* **Backend Deployment:** [https://compoundinglife-api.onrender.com](#) *(Placeholder link)*

### 📸 Screenshots
<div align="center">
  <!-- Markdown image placeholders -->
  <img src="https://via.placeholder.com/800x400/1a1a1a/4ade80?text=Dashboard+Overview" alt="Dashboard Screenshot" width="800" />
  <p><i>The gamified dashboard displaying daily quests, active streaks, and character level.</i></p>
</div>

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 📈 **Habit Tracking** | Build consistency with visual streaks, daily reminders, and completion heatmaps. |
| 🧠 **Skill Trees** | Level up real-life abilities. Gain XP, log practice sessions, and visualize your mastery. |
| 🎯 **Goal Setting** | Break down ambitious life goals into actionable steps with targeted deadlines. |
| 🎮 **Gamification** | Earn XP, level up your character profile, and unlock milestone achievements. |
| 🛡️ **Secure Auth** | JWT-based authentication ensuring your progression data stays private and secure. |
| 📊 **Deep Analytics** | Track your consistency and growth over weeks and months with beautiful charts. |

---

## 💻 Tech Stack

### Frontend
- **Framework:** React.js + Vite
- **Styling:** Tailwind CSS (v3)
- **State Management:** Zustand (Global State) + React Query (Server State)
- **Routing:** React Router v6
- **Data Visualization:** Recharts
- **Icons:** Lucide React

### Backend
- **Framework:** Java 21, Spring Boot 3.3
- **Database:** MySQL 8.0
- **ORM:** Spring Data JPA / Hibernate
- **Authentication:** Spring Security with JWT (JSON Web Tokens)
- **Utilities:** Lombok

### Cloud & Deployment
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render (via Docker)
- **Database Hosting:** Railway

---

## 🏗️ Architecture Overview

CompoundingLife utilizes a robust decoupled architecture:
1. **Client-Side (React):** Handles UI rendering and client state. It communicates securely via Axios interceptors carrying Bearer tokens.
2. **RESTful API (Spring Boot):** Adheres to a strict layered architectural pattern (Controllers → Services → Repositories). Data transfer objects (DTOs) are used strictly to prevent database entity leakage.
3. **Database (MySQL):** Relational data mapping storing users, habits, completion logs, skills, and goals with strict foreign key constraints.

---

## 📂 Folder Structure

<details>
<summary><b>Click to expand full directory tree</b></summary>

```text
CompoundingLife/
├── backend/                        # Spring Boot Application
│   ├── src/main/java/com/compoundinglife/
│   │   ├── config/                 # Security & CORS configuration
│   │   ├── controller/             # REST API endpoints
│   │   ├── dto/                    # Request/Response data structures
│   │   ├── entity/                 # JPA database entities
│   │   ├── exception/              # Global error handling
│   │   ├── repository/             # Spring Data JPA interfaces
│   │   ├── service/                # Core business & gamification logic
│   │   └── util/                   # JWT & helper utilities
│   ├── src/main/resources/
│   │   └── application.yml         # Environment properties
│   └── pom.xml                     # Maven dependencies
│
└── frontend/                       # React Application
    ├── src/
    │   ├── api/                    # Axios API configuration
    │   ├── components/             # Reusable UI components
    │   ├── context/                # Theme and Auth context
    │   ├── hooks/                  # Custom React Query hooks
    │   ├── pages/                  # Main route pages
    │   └── store/                  # Zustand global stores
    ├── index.html
    ├── tailwind.config.js          # Tailwind styling rules
    └── vite.config.js
```
</details>

---

## 🛠️ Installation Guide

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/CompoundingLife.git
cd CompoundingLife
```

### 2. Backend Setup
Ensure you have Java 21+ and Maven installed.

```bash
cd backend
# Create the database locally (MySQL)
mysql -u root -p -e "CREATE DATABASE compoundinglife;"

# Run the application
mvn spring-boot:run
```
*The API will start at `http://localhost:8080`*

### 3. Frontend Setup
Ensure you have Node.js 18+ installed.

```bash
cd frontend
npm install
npm run dev
```
*The React app will start at `http://localhost:5173`*

---

## 🔐 Environment Variables

### Backend (`backend/src/main/resources/application.yml` or OS ENV)
```yaml
DATABASE_URL=jdbc:mysql://localhost:3306/compoundinglife
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_that_must_be_long_enough
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend (`frontend/.env`)
```env
# Point this to your backend API
VITE_API_URL=http://localhost:8080/api
```

---

## 📡 API Endpoints

<details>
<summary><b>Authentication</b></summary>

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate and retrieve JWT |
</details>

<details>
<summary><b>Habits</b></summary>

| Method | Route | Description |
|--------|-------|-------------|
| `GET`  | `/api/habits` | Retrieve all habits for user |
| `POST` | `/api/habits` | Create a new habit |
| `POST` | `/api/habits/{id}/complete`| Mark habit as completed for today (+ XP) |
</details>

<details>
<summary><b>Skills & Goals</b></summary>

| Method | Route | Description |
|--------|-------|-------------|
| `GET`  | `/api/skills` | Retrieve user skill tree |
| `POST` | `/api/skills/{id}/progress`| Log practice session to gain Skill XP |
| `PATCH`| `/api/goals/{id}/progress` | Update goal completion percentage |
</details>

---

## ⚡ Performance & Optimizations

- **Server State Caching:** Used **React Query** on the frontend to cache network requests, handle background refetching, and reduce unnecessary API calls.
- **Efficient UI Rendering:** Used **Zustand** to prevent unnecessary re-renders across the component tree.
- **Database Optimization:** Indexed commonly queried foreign keys (e.g., `user_id` on Habits/Goals) to maintain fast lookup times.
- **Security:** Standardized global exception handling in Spring Boot to ensure internal server traces are never leaked to the client.

---

## 🗺️ Future Roadmap

- [ ] **Social Accountability Groups:** Form parties with friends to tackle goals together.
- [ ] **Global Leaderboards:** See how your consistency ranks against other players.
- [ ] **AI Habit Recommendations:** Smart suggestions based on your chosen skill paths.
- [ ] **Mobile Application:** React Native port for logging habits on the go.
- [ ] **Dark/Light Theme Toggle:** Complete UI theme support.

---

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🧑‍💻 Author

**Your Name**
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: [yourwebsite.com](https://yourwebsite.com)

---

## 💖 Support

If you found this project helpful or inspiring, please consider giving it a ⭐️ on GitHub! 
Found a bug or have a feature request? [Open an issue](https://github.com/yourusername/CompoundingLife/issues).
