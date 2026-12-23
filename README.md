# Portfolio Profiles REST API (Assignment 2)

**Student:** Bakhridenov Alisher (Бахриденов Алишер)  
**Group:** SE-2510  
**Tech Stack:** Node.js, Express, JSON file storage

## Overview

In this assignment, I built a REST API for managing portfolio profiles using the MVC architecture. Instead of a database, profiles are stored locally in `data/profiles.json`. The project includes custom request logging, input validation, a 404 handler for unknown routes, and centralized error handling.

## Project Structure

```text
portfolio-api/
├── controllers/
│   └── profileController.js
├── data/
│   └── profiles.json
├── middleware/
│   ├── errorHandler.js
│   ├── logger.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── .gitignore
├── app.js
├── package.json
└── README.md
