# FITZONE 2050 — AI Fitness Hub

A futuristic, responsive fitness website built as a frontend-only college practical project. FITZONE 2050 brings together general movement ideas, meal inspiration and a small set of wellness tools in a neon-accented interface. It does not provide medical, nutrition or individualized training advice.

## Features

- Six connected pages: Home, BMI Calculator, Workout Plans, Diet Plans, Contact and the FITZONE AI Assistant.
- Responsive layouts for mobile, tablet and desktop, with an accessible collapsible mobile navigation.
- BMI estimate with input validation, broad adult categories, scale indicator and educational disclaimer.
- Searchable workout cards with difficulty filters, a seven-day movement and recovery schedule, exercise-by-exercise guidance with locally drawn SVG movement illustrations, and an interactive workout player with work/rest timers, pause/resume, navigation and explicit completion controls.
- A “My Fitness Journey” dashboard that tracks completed scheduled workout days, weekly completion percentage and previous workout history in browser LocalStorage. A timer ending never marks an exercise or workout complete by itself.
- Meal inspiration with breakfast, lunch, dinner and snack filters; vegetarian and non-vegetarian options are identified.
- Contact form with browser-side validation and clearly explained demo-only success feedback.
- FITZONE AI chat page with a large multiline composer, Enter/Shift+Enter keyboard behavior, separate chat bubbles, loading animation and real POST requests to `/api/chat`. It does not generate built-in or placeholder answers.
- Keyboard-friendly controls, semantic landmarks, focus indicators, reduced-motion support and lazy-loaded meal images.
- Illustrative content is identified as sample/demo content. No form data is transmitted or stored.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

No frontend frameworks, build steps, package installation or database are required. This workspace contains no chat backend; run a compatible server that handles `POST /api/chat` at the same origin to receive real AI replies. The browser sends JSON `{ "message": "..." }` and accepts a plain-text response or JSON with a `reply`, `response` or `answer` string. Without that endpoint, the assistant displays the actual connection/server error and does not invent an answer. Google Fonts and Unsplash images load from the internet; without an internet connection the system font fallback still works, but remote images and fonts may not display.

## Project structure

```text
FITZONE-2050/
├── index.html
├── assistant.html
├── assistant.css
├── assistant.js
├── pages/
│   ├── bmi.html
│   ├── workout.html
│   ├── diet.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   ├── bmi.js
│   ├── workout.js
│   └── contact.js
├── images/
│   └── .gitkeep
├── .gitignore
└── README.md
```

## Run locally

### VS Code Live Server

1. Open the `FITZONE-2050` folder in Visual Studio Code.
2. Install the **Live Server** extension by Ritwick Dey if it is not already installed.
3. In Explorer, right-click `index.html` and choose **Open with Live Server**.
4. The site opens in your browser. Use the navigation to visit the four pages inside `pages/`.

Alternatively, open `index.html` directly in a modern browser. Live Server is recommended for consistent local navigation.

## Test the features

1. **Navigation:** Use every desktop link; narrow the browser or use device emulation, open the menu, follow a link, and test closing with Escape.
2. **BMI:** On BMI Calculator, try blank values, out-of-range values, then height `170` and weight `65`. The estimate should be about `22.5`. Reset should clear the result.
3. **Workouts:** Select each difficulty chip, search `mobility`, clear the search and open a workout. Select every movement in the session list to review its illustration, starting position, posture cues, steps, breathing, common mistakes, beginner modification, recommended repetitions/duration and rest. Test the guide’s Previous/Next controls and mark exercises complete from either the guide or session. Start, pause and resume timers; let a timer end and confirm it does not mark the movement complete. Try Next, Previous and Skip rest. The workout completion button stays disabled until every exercise is explicitly marked complete.
4. **Fitness journey:** Start a session from a scheduled workout day and explicitly complete all its exercises before completing the workout. Confirm that the scheduled day gets a checkmark, the weekly percentage updates, and history lists the workout and movements. Refresh and verify that progress remains. Recovery and rest days are neutral. Use Reset progress and confirm the dialog to clear saved progress; cancel the dialog to keep it.
5. **Meals:** On Nutrition, choose Breakfast, Lunch, Dinner and Snacks, then restore All ideas. The visible meal count should update.
6. **Contact:** Submit an empty form, then enter valid details (email format and a message of at least 10 characters). The demo success message should appear, explaining that nothing was sent.
7. **Responsive layout:** Use browser device emulation at widths near 1920, 1366, 768 and 375 pixels. Check menu behavior, readable text, workout/detail panels and that no horizontal scrollbar appears.
8. **Browser console:** Open Developer Tools and check Console and Network. Remote fonts/images require internet access; workout illustrations are generated locally as SVG and need no remote image request.
9. **AI assistant:** Open **AI Assistant** from the home navigation or hero. Type a message and press Enter; Shift+Enter should add a line break. Confirm the loading indicator, user bubble and server reply. The chat backend must be running at the same origin with the documented `/api/chat` request/response contract; without it, a visible error is expected and no fake reply is shown.

## GitHub repository

This project has not been uploaded and no repository URL is claimed. To publish it:

1. Sign in to GitHub and select **New repository**.
2. Name it `FITZONE-2050`; choose public or private and do not initialize it with files if you plan to push this existing folder.
3. In a terminal opened at the project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Build FITZONE 2050 fitness website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/FITZONE-2050.git
   git push -u origin main
   ```

4. Replace `YOUR-USERNAME` with your GitHub username. The GitHub repository URL will be shown on the repository page after the push.

## Screenshots

Add your own screenshots after running the project:

- `[Home page screenshot](screenshots/home.png)`
- `[BMI calculator screenshot](screenshots/bmi.png)`
- `[Workout plans screenshot](screenshots/workouts.png)`
- `[Diet plans screenshot](screenshots/diet.png)`
- `[Contact page screenshot](screenshots/contact.png)`

## Limitations

- BMI is a simplified estimate for educational use and is not a diagnosis.
- Fitness and food information is general and not individualized professional advice.
- Workout progress is stored only in this browser on this device. Clearing browser data removes it; there is no account, cloud sync or backup.
- Contact form submissions are validated locally only; no message is sent or saved.
- Hero and food imagery and Google Fonts are third-party remote resources.
- The project is frontend-only and has no authentication, account data, or backend.
