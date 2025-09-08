# pwebsite

This is a React application.

## Project Structure

- **index.html**: The main HTML document where the React app is rendered.
- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **README.md**: Documentation for the project, including setup instructions and usage details.
- **.eslintrc.json**: Configuration for ESLint, specifying linting rules and environment settings.
- **.prettierrc**: Configuration for Prettier, specifying formatting rules.
- **.gitignore**: Specifies files and directories to be ignored by Git.
- **src/main.jsx**: Entry point of the React application.
- **src/App.jsx**: Main application component that sets up routing and layout.
- **src/styles/global.css**: Global styles applied throughout the application.
- **src/styles/variables.css**: CSS variables for consistent styling.
- **src/data/projects.js**: Exports an array of project objects for the portfolio.
- **src/data/resume.js**: Exports an array of resume data.
- **src/pages/Home.jsx**: Home page component with introduction and main content.
- **src/pages/Portfolio.jsx**: Portfolio page component displaying project cards.
- **src/pages/Resume.jsx**: Resume page component presenting resume information.
- **src/pages/Contact.jsx**: Contact page component with contact information and form.
- **src/components/TerminalNav/index.jsx**: Navigation component styled like a terminal interface.
- **src/components/TerminalNav/styles.css**: Styles for the TerminalNav component.
- **src/components/ProjectCard/index.jsx**: Component displaying individual project details.
- **src/components/ProjectCard/styles.css**: Styles for the ProjectCard component.
- **src/components/ExperienceCard/index.jsx**: Component displaying individual work experience details.
- **src/components/ExperienceCard/styles.css**: Styles for the ExperienceCard component.
- **src/components/SkillBadge/index.jsx**: Component displaying individual skill badges.
- **src/components/SkillBadge/styles.css**: Styles for the SkillBadge component.
- **src/components/Modal/index.jsx**: Component displaying additional information in a dialog.
- **src/components/Modal/styles.css**: Styles for the Modal component.
- **src/components/Footer/index.jsx**: Component containing footer information and links.
- **src/components/Footer/styles.css**: Styles for the Footer component.
- **src/assets**: Directory for storing asset files.
- **public**: Directory for static files served directly.

## Setup Instructions

1. Clone the repository or download the project files.
2. Navigate to the project directory.
3. Run `npm install` to install the dependencies.
4. Run `npm run dev` to start the development server.
5. Open your browser and go to `http://localhost:5173` to view the application.

## Usage

- Navigate through the application using the terminal-style navigation at the top.
- Explore the portfolio, resume, and contact pages.
- The application is designed to be responsive and accessible.

## Deployment

For deployment, consider using platforms like Vercel or Netlify. Follow their documentation for connecting your repository and deploying your app.