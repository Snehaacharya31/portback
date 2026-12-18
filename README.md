# Sneha - MERN Portfolio

MongoDB + Express + React (Vite) + Node.js portfolio with animated tech background,
mouse-reactive particles, 3D tilt cards and animated skill bars.

## Sections
1. Home (Hi, I'm Sneha + photo + goal + LinkedIn / GitHub / WhatsApp / Instagram)
2. About Me (summary + View / Download resume)
3. Education (MCA, BCA, PUC, SSLC)
4. Skills (technical, language, tools - animated percentages)
5. Internship (+ certificate)
6. Certificates (name, institute, document)
7. Projects (description, languages, tools)
8. Contact Me (name, email, subject, message -> Gmail + saved in MongoDB)

## Run in VS Code
Prerequisites: Node.js 18+, MongoDB (local) or a free MongoDB Atlas URI.

```bash
# 1. open the folder:  File > Open Folder > sneha-portfolio
# 2. open terminal (Ctrl + `) and install everything
npm run install:all

# 3. create server/.env from the example and fill it
cp server/.env.example server/.env        # Windows: copy server\.env.example server\.env

# 4. start frontend + backend together
npm run dev
```
Open http://localhost:5173 (API runs on http://localhost:5000).

## Make it yours
- Edit **client/src/data/portfolio.js** - name, goal, social links, WhatsApp number,
  education, skills + percentages, internship, certificates, projects.
- Put your photo at `client/public/images/sneha.jpg` and set `photo` in the data file.
- Put your files in `client/public/documents/` (see README.txt there):
  `Sneha_Resume.docx`, `internship-certificate.pdf`, `certificates/*.pdf`.

## Gmail setup (contact form)
1. Turn on 2-Step Verification in your Google account.
2. Google Account > Security > **App passwords** > create one.
3. Put it in `server/.env` as `EMAIL_PASS` (and your Gmail as `EMAIL_USER` / `RECEIVER_EMAIL`).
Normal Gmail passwords will NOT work.

## Notes
- **View Resume**: a .docx cannot be shown inside a browser. On localhost the file opens/downloads;
  once deployed on a public URL it opens in an in-page Microsoft Office viewer.
- **Deploy**: `npm run build`, then run the server with `NODE_ENV=production npm start`
  (it serves the built React app). Or host client (Vercel/Netlify, set `VITE_API_URL`) and server (Render) separately.
"# portfolio-backend" 
"# portfolio-frontend" 
