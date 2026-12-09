MITRA -- Andhra Pradesh College Guide
MITRA is a student-focused web application that helps students explore
higher-education options across Andhra Pradesh. Students can ask
questions about colleges, courses, admissions, fees, placements,
scholarships, and campus life through a conversational interface.
Live Demo
Deployed website: https://mitra-student-bot.onrender.com
GitHub Repository
https://github.com/srinivasesarla87/MITRA-STUDENT-BOT
Features
- Student login page.
- Chat interface for college-related questions.
- College and course information from the project's local data files.
- Suggested questions to help students get started.
- Responsive interface for desktop and mobile browsers.
- Entry-page redirection to the login page.
Technology Stack
- HTML5
- CSS3
- JavaScript
- JSON
Project Structure
MITRA-STUDENT-BOT/
├── index.html          # Website entry page; redirects to login.html
├── login.html          # Student login page
├── login.css           # Login page styles
├── chat.html           # Main chatbot interface
├── style.css           # Chat interface styles
├── app.js              # Chatbot application logic
├── college-data.js     # College data used by the application
├── colleges.json       # College data in JSON format
├── build_data.ps1      # Data-building utility
├── Mitra.code-workspace
├── Mitra_AP_College_Guide.zip
└── README.md
Run Locally
1. Clone the repository:
   git clone https://github.com/srinivasesarla87/MITRA-STUDENT-BOT.git
2. Open the project folder:
   cd MITRA-STUDENT-BOT
3. Start a local web server (Python required):
   python -m http.server 8000
4. Visit http://localhost:8000 in your browser.
The entry page should redirect visitors to the login page.
Deploy on Render
This project is deployed as a static website on Render.
1. Open Render.
2. Select New → Static Site.
3. Connect the GitHub repository srinivasesarla87/MITRA-STUDENT-BOT.
4. Select the main branch.
5. Configure the settings:
     Setting             Value
     Runtime             Static Site
   Branch              main
   Root Directory      Leave blank
   Build Command       Leave blank
   Publish Directory   .
6. Create the Static Site and wait for deployment to complete.
7. Visit the live website: https://mitra-student-bot.onrender.com
Deployment Checks
- Keep index.html in the repository root.
- Confirm index.html redirects to login.html.
- Confirm the login flow opens chat.html after successful login.
- Check that all referenced CSS, JavaScript, and data files are
  present at the expected paths.
- After updating GitHub, confirm that Render has deployed the latest
  commit.
- If an old page appears, hard-refresh the browser with
  Ctrl + Shift + R.
Information Accuracy
College details, fees, admission deadlines, and placement information
may change. Students should verify important details with the respective
college or its official website. MITRA is a guidance tool and is not an
official college ranking service.
