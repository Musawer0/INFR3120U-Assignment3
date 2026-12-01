# INFR3120U Assignment 3 - CourseTrack

Name: Musawer Beissed  
Course: INFR3120U Web & Script Programming (Fall 2026)

CourseTrack is a simple assignment tracker and directory made with Node.js, Express, EJS, and MongoDB (Mongoose). Anyone can view the assignment list on the public directory page, and signed-in users (Google or GitHub) can add new entries, edit them, or delete them after confirming the popup. The project plan is in `Project_Plan.docx`.

## How to run it locally
1. Run `npm install`
2. Make a `.env` file in the root folder using `.env.example` as a guide (add your `MONGODB_URI`, `SESSION_SECRET`, `BASE_URL`, and Google/GitHub OAuth keys)
3. Run `npm start` and open `http://localhost:3000`

## CSS & External Sources
- Custom CSS: I wrote my own CSS in `public/stylesheets/style.css` for the navy/slate colors, splash banner, and directory table styles.
- Bootstrap 5.3.3: Used for the responsive layout, navbar, forms, and table (https://getbootstrap.com/)
- Font Awesome 6.5.1: Used for icons across the site (https://fontawesome.com/)
- Express Generator (`express-generator --view=ejs`): Used to set up the starter Express and EJS folders (https://expressjs.com/en/starter/generator.html)
- Passport.js (`passport`, `passport-google-oauth20`, `passport-github2`): Used for Google and GitHub authentication (https://www.passportjs.org/)
- Course lecture slides (INFR3120U) were also referenced for Express routes, EJS partials, Mongoose, and Passport sessions.