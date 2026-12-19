import express from 'express'
import { randomUUID } from 'crypto'
import { sql } from './db.js'

const app = express()
// Allow the frontend (Vercel or any origin) to call this API.
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    if (req.method === 'OPTIONS') return res.sendStatus(204)
    next()
})
app.use(express.json())

function mapProperty(row) {
    return {
        id: row.id,
        title: row.title,
        price: Number(row.price),
        location: row.location,
        beds: Number(row.beds),
        baths: Number(row.baths),
        sqft: Number(row.sqft),
        type: row.type,
        image: row.image,
        featured: row.featured,
        description: row.description,
    }
}

function mapAgent(row) {
    return {
        id: row.id,
        name: row.name,
        role: row.role,
        agency: row.agency,
        email: row.email,
        phone: row.phone,
        avatar: row.avatar,
        serviceAreas: row.service_areas || [],
        yearsExperience: row.years_experience,
        totalListings: row.total_listings,
        rating: row.rating === null ? null : Number(row.rating),
        languages: row.languages || [],
        description: row.description,
        listings: row.listings || [],
    }
}

function mapContact(row) {
    return {
        id: row.id,
        name: row.name,
        email: row.email,
        subject: row.subject,
        message: row.message,
        date: row.date,
    }
}

// GET /api/properties  (?featured=true)
app.get('/api/properties', async (req, res) => {
    try {
        const rows = req.query.featured === 'true'
            ? await sql`SELECT * FROM properties WHERE featured = true ORDER BY created_at DESC, id`
            : await sql`SELECT * FROM properties ORDER BY created_at DESC, id`
        res.json(rows.map(mapProperty))
    } catch (err) {
        console.error('GET /api/properties failed:', err)
        res.status(500).json({ error: 'Could not load properties' })
    }
})

// GET /api/properties/:id
app.get('/api/properties/:id', async (req, res) => {
    try {
        const rows = await sql`SELECT * FROM properties WHERE id = ${req.params.id}`
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Property not found' })
        }
        res.json(mapProperty(rows[0]))
    } catch (err) {
        console.error('GET /api/properties/:id failed:', err)
        res.status(500).json({ error: 'Could not load property' })
    }
})

// POST /api/properties
app.post('/api/properties', async (req, res) => {
    const {
        title, location, price, beds, baths, sqft,
        type = 'house', image, description = '', featured = false
    } = req.body || {}

    if (!title || !location || !image || price === undefined || price === '') {
        return res.status(400).json({ error: 'title, location, price and image are required' })
    }

    try {
        const rows = await sql`
            INSERT INTO properties (id, title, price, location, beds, baths, sqft, type, image, featured, description)
            VALUES (
                ${randomUUID()}, ${title}, ${Number(price) || 0}, ${location},
                ${Number(beds) || 0}, ${Number(baths) || 0}, ${Number(sqft) || 0},
                ${type}, ${image}, ${Boolean(featured)}, ${description}
            )
            RETURNING *
        `
        res.status(201).json(mapProperty(rows[0]))
    } catch (err) {
        console.error('POST /api/properties failed:', err)
        res.status(500).json({ error: 'Could not add property' })
    }
})

// GET /api/agents
app.get('/api/agents', async (req, res) => {
    try {
        const rows = await sql`SELECT * FROM agents ORDER BY id`
        res.json(rows.map(mapAgent))
    } catch (err) {
        console.error('GET /api/agents failed:', err)
        res.status(500).json({ error: 'Could not load agents' })
    }
})

// POST /api/contacts
app.post('/api/contacts', async (req, res) => {
    const { name, email, subject = 'General Inquiry', message, date } = req.body || {}

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'name, email and message are required' })
    }

    try {
        const rows = await sql`
            INSERT INTO contacts (id, name, email, subject, message, date)
            VALUES (
                ${randomUUID()}, ${name}, ${email}, ${subject}, ${message},
                ${date || new Date().toLocaleDateString()}
            )
            RETURNING *
        `
        res.status(201).json(mapContact(rows[0]))
    } catch (err) {
        console.error('POST /api/contacts failed:', err)
        res.status(500).json({ error: 'Could not save message' })
    }
})

const port = Number(process.env.PORT) || 3001
const host = process.env.HOST || '0.0.0.0'
app.listen(port, host, () => {
    console.log(`API server running at http://${host}:${port}`)
})
