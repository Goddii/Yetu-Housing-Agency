# Yetu Housing Agency 🏠

A real estate web application built with React and Vite. Property data, agents and contact inquiries are stored in a Neon Postgres database and served by a small Express API.

---

## Features

- Browse all property listings, with filters by location, price range and property type
- View a full detail page for each property
- Featured properties on the home page
- Browse agent profiles and their listings
- Save properties to a shortlist (Favourites)
- Add a new listing through a form
- Submit a contact form that saves to the database
- Responsive layout across desktop, tablet and mobile

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI framework |
| React Router DOM v7 | Client-side routing and navigation |
| Vite | Development build tool |
| Express 5 | API server (`server/index.js`) |
| Neon Postgres (`@neondatabase/serverless`) | Database |
| CSS (App.css, Properties.css, index.css, Listings.css) | Styling and responsive layout |
| React Icons / Font Awesome | Icons |

---

## Project Structure

```
yetu-housing-agency/
├── server/
│   ├── db.js          # Neon connection helper
│   ├── index.js       # Express API (port 3001)
│   ├── schema.sql     # Database schema
│   └── seed.js        # Seed script (npm run db:setup)
├── src/
│   ├── api.js         # Frontend API client
│   ├── assets/        # Logo and images
│   ├── components/    # React components
│   ├── App.jsx        # Root component and routes
│   ├── App.css        # Global styles
│   ├── index.css      # Contact and footer styles
│   └── main.jsx       # React entry point
├── .env.example       # Environment variable template
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Neon](https://neon.tech) database (or any Postgres connection string)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/yetu-housing-agency.git
cd yetu-housing-agency
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the template and set your database URL:

```bash
cp .env.example .env
# edit .env and set DATABASE_URL
```

### Database setup

Create the tables and seed sample data:

```bash
npm run db:setup
```

---

## Running the App

You need **two terminals** running at the same time.

**Terminal 1 — Start the API server:**

```bash
npm run dev:api
```

**Terminal 2 — Start the React app:**

```bash
npm run dev
```

Then open your browser at:

```
http://localhost:5173
```

> The Vite dev server proxies `/api` requests to the API server on port 3001.

---

## API Endpoints

Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/properties` | Fetch all properties |
| GET | `/api/properties?featured=true` | Fetch featured properties only |
| GET | `/api/properties/:id` | Fetch a single property by ID |
| POST | `/api/properties` | Add a new property |
| GET | `/api/agents` | Fetch all agents |
| POST | `/api/contacts` | Submit a contact form message |

---

## Pages Overview

### Home (`/`)
- Hero section with a single headline and a call to action
- Stats row (listings, agents, experience, awards)
- Featured properties fetched from `/api/properties?featured=true`
- Call-to-action section linking to the Enquire page

### Residences (`/properties`)
- Fetches all properties from `/api/properties`
- Filter bar for location, price range and property type (client-side)
- Each card links to the property detail page; save to shortlist

### Property Detail (`/properties/:id`)
- Fetches a single property by ID
- Full image, title, price, location, beds, baths, sqft, type and description
- Arrange a viewing or save to shortlist

### Agents (`/agent`)
- Fetches all agents from `/api/agents`
- Displays agent profile, contact details and their listings

### Enquire (`/contact`)
- Form with full name, email, subject and message
- Submits via POST to `/api/contacts`
- Input formatting: names auto-capitalised, email auto-lowercased

### Saved (`/favourites`)
- Lists properties saved to the browser's local storage

### Add a Residence (`/listings`)
- Form to add a new property to the database

---

## License

This project was built for educational purposes.