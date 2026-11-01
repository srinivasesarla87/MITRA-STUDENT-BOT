# Mitra — Andhra Pradesh College Guide

Mitra is a friendly college-information chatbot for students exploring higher education in Andhra Pradesh. It can explain courses, suggest colleges to compare, and answer common questions about admissions, fees, internships, scholarships, and placements.

## Open Mitra

1. Extract the ZIP file to a folder.
2. Open `index.html` in a web browser.
3. Type a question or choose one of the suggestion buttons.

The app runs locally in the browser and uses `college-data.js`; no installation or sign-in is needed.

## About the answers

Mitra uses a built-in college information set and local response rules. Answers are designed to be conversational and may include course names and campus locations. Fees, admission rules, deadlines, and placement information can change, so confirm current details with the college. Ask Mitra for an official source when you want to check a detail.

Mitra is a student guide, not an official ranking or a complete directory of every college in Andhra Pradesh. Its local response engine is not a general-purpose ChatGPT system and may ask for more detail when a question is outside its information.

## Updating college data

Edit `colleges.json`, then run `build_data.ps1` in PowerShell to regenerate `college-data.js`.
