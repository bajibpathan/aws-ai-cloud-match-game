# ☁️ AI AWS Cloud Match Game

An interactive, gamified static web application designed to help tech beginners master foundational and advanced AWS cloud concepts using real-world analogies and browser-based AI capabilities.

## 🚀 Features

- **16-Card Educational Grid:** Features 8 core AWS services (EC2, S3, RDS, IAM, Lambda, CloudFront, VPC, and Auto Scaling) paired with intuitive analogies.
- **True Randomization:** Implements the Fisher-Yates Shuffle algorithm to ensure a completely unique card layout every time the game is loaded or restarted.
- **Native AI Speech Synthesis:** Leverages the browser's built-in `SpeechSynthesis` API to read service descriptions out loud upon a successful match, reinforcing learning through auditory feedback.
- **Serverless & Cost-Free Execution:** Requires zero backend servers or external API keys—the entire app compiles and runs locally in the client browser.
- **Responsive Web Design:** Built with mobile-first CSS Grid and Flexbox mechanics to look spectacular on desktops, tablets, and smartphones.

## 🛠️ Project Structure
```bash
├── index.html       # The structure and layout of the game board
├── style.css        # Modern, responsive dark-mode UI styling and animations
└── script.js       # Game logic, randomizing shuffle, and AI voice execution
```
## 💻 Getting Started Locally

Because this project uses JavaScript ES6 Modules (`import`/`export`), modern browsers restrict running it directly from a double-clicked local file due to CORS security policies.

1. Clone or download this repository to your local computer.
2. Open the folder in an IDE like **VS Code**.
3. Install the **Live Server** extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Turn your sound on and start matching!

## ☁️ Cloud Deployment

This application is designed to be hosted entirely on **AWS S3** as a static website. Because it lacks a server-side backend, hosting costs scale to practically $0.00/month under standard tier visibility.