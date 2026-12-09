# MITRA – Andhra Pradesh College Guide

**MITRA** is a student-focused web application that helps students
explore higher-education options across Andhra Pradesh. Students can ask
questions about colleges, courses, admissions, fees, placements,
scholarships, and campus life through a conversational interface.

## 🌐 Live Demo

**[Open MITRA – Live Website](https://mitra-student-bot.onrender.com)**

## 💻 GitHub Repository

**[srinivasesarla87/MITRA-STUDENT-BOT](https://github.com/srinivasesarla87/MITRA-STUDENT-BOT)**

------------------------------------------------------------------------

## ✨ Features

- **Student Login:** Login page for students.
- **College Guidance Chatbot:** Ask questions about colleges and courses
  in natural language.
- **College Information:** Uses the project’s local college and course
  data files.
- **Suggested Questions:** Quick prompts help students start exploring.
- **Responsive Interface:** Designed for desktop and mobile browsers.
- **Login Redirection:** The website entry page redirects visitors to
  the login page.

## 🛠️ Technology Stack

| Technology | Purpose                          |
|------------|----------------------------------|
| HTML5      | Web page structure               |
| CSS3       | Styling and responsive layout    |
| JavaScript | Chatbot and user-interface logic |
| JSON       | College information data         |

## 📁 Project Structure

``` text
MITRA-STUDENT-BOT/
│
├── index.html                  # Website entry point; redirects to login
├── login.html                  # Student login page
├── login.css                   # Login page styles
├── chat.html                   # Main chatbot interface
├── style.css                   # Chat interface styles
├── app.js                      # Chatbot application logic
├── college-data.js             # College data used by the application
├── colleges.json               # College data in JSON format
├── build_data.ps1              # Data-building utility script
├── Mitra.code-workspace        # Workspace configuration
├── Mitra_AP_College_Guide.zip  # Project archive
└── README.md                   # Project documentation
```

## 🚀 Run the Project Locally

### 1. Clone the repository

``` bash
git clone https://github.com/srinivasesarla87/MITRA-STUDENT-BOT.git
```

### 2. Open the project folder

``` bash
cd MITRA-STUDENT-BOT
```

### 3. Start a local web server

Make sure Python is installed, then run:

``` bash
python -m http.server 8000
```

### 4. Open the application

Visit:

``` text
http://localhost:8000
```

The entry page should redirect you to the student login page.

## ☁️ Deployment on Render

MITRA is deployed as a **Render Static Site**.

| Render Setting    | Value                                |
|-------------------|--------------------------------------|
| Service Type      | Static Site                          |
| Repository        | `srinivasesarla87/MITRA-STUDENT-BOT` |
| Branch            | `main`                               |
| Root Directory    | Leave blank                          |
| Build Command     | Leave blank                          |
| Publish Directory | `.`                                  |

### Live Deployment

**<https://mitra-student-bot.onrender.com>**

When changes are committed and pushed to the connected GitHub branch,
Render can automatically deploy the latest version if auto-deploy is
enabled.

## ✅ Deployment Checklist

- Keep `index.html` in the repository root.
- Confirm that `index.html` redirects to `login.html`.
- Confirm that successful login opens `chat.html`.
- Ensure the CSS, JavaScript, and data files are available at the paths
  referenced by the application.
- Check the latest deployment status in the Render dashboard after
  pushing changes.
- If an older version appears, hard-refresh the browser using **Ctrl +
  Shift + R**.

## ℹ️ Information Accuracy

College details, fees, admission deadlines, and placement information
may change. Students should verify important details with the respective
college or its official website. MITRA is a guidance tool and is not an
official college ranking service.

## 📄 License

No license is specified in this repository. Contact the repository owner
before reusing or redistributing this project.

------------------------------------------------------------------------

<p align="center">
**MITRA – A little clarity for your next big step.**
</p>
