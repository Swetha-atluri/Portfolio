# Atluri Swetha: portfolio
## Content schema (data/portfolio.json)
- Text: name, initials, role, value, availability, lastUpdated, email, photo, resume, github, linkedin, formspree
- about: paragraphs; skills: {category: [items]}
- projects: title, domain, problem, solution, stack[], github; optional demo, image, evaluation, contribution, limitations
- capstone: title, problem, architecture[], stack, github
- experience, training, education: [title, dates, description]; achievements: [text]

Empty optional fields are hidden.

## Run locally
`python -m http.server 8000`, then open http://localhost:8000

## Deploy (GitHub Pages)
Push these files to a public repo, then Settings → Pages → Deploy from a branch → main / root.
