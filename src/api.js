const API_URL = import.meta.env.VITE_API_URL || '/api'

async function request(path, options = {}) {
    const res = await fetch(`${API_URL}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })
    if (!res.ok) {
        let message = `Request failed (${res.status})`
        try {
            const body = await res.json()
            if (body.error) message = body.error
        } catch {
            // ignore JSON parse errors
        }
        throw new Error(message)
    }
    return res.json()
}

export function getProperties() {
    return request('/properties')
}

export function getFeaturedProperties() {
    return request('/properties?featured=true')
}

export function getProperty(id) {
    return request(`/properties/${encodeURIComponent(id)}`)
}

export function addProperty(property) {
    return request('/properties', {
        method: 'POST',
        body: JSON.stringify(property),
    })
}

export function getAgents() {
    return request('/agents')
}

export function sendContact(contact) {
    return request('/contacts', {
        method: 'POST',
        body: JSON.stringify(contact),
    })
}
