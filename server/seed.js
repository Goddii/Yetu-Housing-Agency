import { readFileSync } from 'fs'
import { sql } from './db.js'

const db_data = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))
const schema = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8')

async function main() {
    console.log('Creating tables...')
    // Run each statement separately because the Neon HTTP driver runs one statement per call.
    const statements = schema
        .split(';')
        .map(s => s.trim())
        .filter(Boolean)
    for (const statement of statements) {
        await sql.query(statement)
    }

    console.log('Clearing old data...')
    await sql`DELETE FROM properties`
    await sql`DELETE FROM agents`
    await sql`DELETE FROM contacts`

    console.log('Importing properties...')
    for (const p of db_data.properties) {
        await sql`
            INSERT INTO properties (id, title, price, location, beds, baths, sqft, type, image, featured, description)
            VALUES (
                ${String(p.id)}, ${p.title}, ${Number(p.price) || 0}, ${p.location},
                ${Number(p.beds) || 0}, ${Number(p.baths) || 0}, ${Number(p.sqft) || 0},
                ${p.type}, ${p.image}, ${Boolean(p.featured)}, ${p.description || ''}
            )
        `
    }

    console.log('Importing agents...')
    for (const a of db_data.agents) {
        await sql`
            INSERT INTO agents (id, name, role, agency, email, phone, avatar, service_areas,
                years_experience, total_listings, rating, languages, description, listings)
            VALUES (
                ${String(a.id)}, ${a.name}, ${a.role}, ${a.agency}, ${a.email}, ${a.phone},
                ${a.avatar}, ${a.serviceAreas || []}, ${Number(a.yearsExperience) || 0},
                ${Number(a.totalListings) || 0}, ${a.rating ?? null}, ${a.languages || []},
                ${a.description || ''}, ${JSON.stringify(a.listings || [])}::jsonb
            )
        `
    }

    console.log('Importing contacts...')
    for (const c of db_data.contacts) {
        await sql`
            INSERT INTO contacts (id, name, email, subject, message, date)
            VALUES (
                ${String(c.id)}, ${c.name}, ${c.email}, ${c.subject}, ${c.message}, ${c.date}
            )
        `
    }

    console.log('Done. Database is ready.')
    process.exit(0)
}

main().catch(err => {
    console.error('Seed failed:', err)
    process.exit(1)
})
