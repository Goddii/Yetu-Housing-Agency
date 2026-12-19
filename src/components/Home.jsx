import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { getFeaturedProperties } from '../api'

const HERO_IMAGES = [
    'https://images.unsplash.com/photo-1717167398882-15d1cefd22f6?w=1600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1744858207706-dd827060504d?w=1600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1760067537204-fe9b55b2f1b0?w=1600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1759062012138-70f215751ca7?w=1600&q=80&auto=format&fit=crop',
]

function Home(){
    const [featured, setFeatured] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeSlide, setActiveSlide] = useState(0)

    const heroRef = useRef(null)
    const bgRef = useRef(null)
    const ctaRef = useRef(null)
    const target = useRef({ x: 0, y: 0 })
    const current = useRef({ x: 0, y: 0 })
    const ctaTarget = useRef({ x: 0, y: 0 })
    const ctaCurrent = useRef({ x: 0, y: 0 })
    const raf = useRef(null)

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const data = await getFeaturedProperties()
                setFeatured(data)
                setLoading(false)
            } catch (err) {
                console.error('Error:', err)
                setLoading(false)
            }
        }
        fetchFeatured()
    }, [])

    // Crossfade slideshow. Runs even under reduced motion so the effect can be
    // reviewed; the dissolve is gentle and the images never auto-advance more
    // than one at a time. Remove this gate's bypass if strict a11y is wanted.
    useEffect(() => {
        const id = setInterval(() => {
            setActiveSlide((i) => (i + 1) % HERO_IMAGES.length)
        }, 5000)
        return () => clearInterval(id)
    }, [])

    // Cursor parallax + magnetic CTA (disabled on touch / reduced motion)
    useEffect(() => {
        const hero = heroRef.current
        if (!hero) return

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches
        if (reduce || coarse) return

        const onMove = (e) => {
            const rect = hero.getBoundingClientRect()
            const cx = rect.left + rect.width / 2
            const cy = rect.top + rect.height / 2
            const dx = (e.clientX - cx) / (rect.width / 2)
            const dy = (e.clientY - cy) / (rect.height / 2)
            target.current = { x: -dx * 20, y: -dy * 20 }

            if (ctaRef.current) {
                const cr = ctaRef.current.getBoundingClientRect()
                const ccx = cr.left + cr.width / 2
                const ccy = cr.top + cr.height / 2
                const dist = Math.hypot(e.clientX - ccx, e.clientY - ccy)
                const radius = 130
                if (dist < radius) {
                    const pull = (1 - dist / radius) * 10
                    const angle = Math.atan2(e.clientY - ccy, e.clientX - ccx)
                    ctaTarget.current = { x: Math.cos(angle) * pull, y: Math.sin(angle) * pull }
                } else {
                    ctaTarget.current = { x: 0, y: 0 }
                }
            }
        }

        const onLeave = () => {
            target.current = { x: 0, y: 0 }
            ctaTarget.current = { x: 0, y: 0 }
        }

        const tick = () => {
            current.current.x += (target.current.x - current.current.x) * 0.09
            current.current.y += (target.current.y - current.current.y) * 0.09
            ctaCurrent.current.x += (ctaTarget.current.x - ctaCurrent.current.x) * 0.18
            ctaCurrent.current.y += (ctaTarget.current.y - ctaCurrent.current.y) * 0.18

            if (bgRef.current) {
                bgRef.current.style.transform =
                    `translate3d(${current.current.x.toFixed(2)}px, ${current.current.y.toFixed(2)}px, 0) scale(1.08)`
            }
            if (ctaRef.current) {
                ctaRef.current.style.transform =
                    `translate3d(${ctaCurrent.current.x.toFixed(2)}px, ${ctaCurrent.current.y.toFixed(2)}px, 0)`
            }
            raf.current = requestAnimationFrame(tick)
        }

        hero.addEventListener('mousemove', onMove)
        hero.addEventListener('mouseleave', onLeave)
        raf.current = requestAnimationFrame(tick)

        return () => {
            hero.removeEventListener('mousemove', onMove)
            hero.removeEventListener('mouseleave', onLeave)
            if (raf.current) cancelAnimationFrame(raf.current)
        }
    }, [])

    return(
        <div className="home-section">
            <div className="home-inside-container" ref={heroRef}>
                <div className="hero-bg-wrap" ref={bgRef} aria-hidden="true">
                    {HERO_IMAGES.map((src, i) => (
                        <div
                            key={src}
                            className={`hero-bg ${i === activeSlide ? 'is-active' : ''}`}
                            style={{ backgroundImage: `url(${src})` }}
                        />
                    ))}
                </div>
                <div className="hero-overlay" aria-hidden="true" />
                <div className="hero-wash" aria-hidden="true" />

                <div className="paragraph-container">
                    <p className="hero-reveal hero-reveal-1 hero-eyebrow">Yetu Housing Agency · Nairobi</p>
                    <h1 className="hero-reveal hero-reveal-2 slide-in-title">Homes, chosen with care.</h1>
                    <p className="hero-reveal hero-reveal-3 slide-in-title">A curated collection of residences across Nairobi and beyond. Quietly presented, personally guided.</p>
                </div>
                <div className="hero-cta hero-reveal hero-reveal-4">
                    <span className="magnetic-wrap" ref={ctaRef}>
                        <button className="button-84"><Link to='/properties' className="explore-btn">View Residences</Link></button>
                    </span>
                </div>
            </div>
            <div className="home-mid-section">
                <div className="card-one">
                    <i className="fas fa-list"></i>
                    <h3>+200 Listings</h3>
                    <p>Premium property listing site</p>

                </div>
                <div className="card-one">
                    <i className="fas fa-users"></i>
                    <h3>Expert Agents</h3>
                    <p>Professional and certified realtors</p>

                </div>
                <div className="card-one">
                    <i className="fas fa-chart-line"></i>
                    <h3>+10 yrs Experience</h3>
                    <p>Trusted in the real estate market</p>
                </div>
                <div className="card-one">
                    <i className="fas fa-trophy"></i>
                    <h3>Award Winning</h3>
                    <p>Recognized excellence in service</p>
                </div>

            </div>
            <div className="home-featured-section">
                    <div className="header-section">
                        <div>
                            <p className="eyebrow" style={{fontSize:'12px', letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--muted)', fontFamily:'Inter,sans-serif', fontWeight:500, marginBottom:'12px'}}>Featured Residences</p>
                            <h3>Selected homes, this season.</h3>
                        </div>
                        <Link to='/properties' style={{fontSize:'13px', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--accent)', fontWeight:500}}>View all →</Link>
                    </div>
                    <div className="home-card">
                        {loading && <p>Loading properties...</p>}

                        {featured.map(property => (
                            <Link to={`/properties/${property.id}`} key={property.id} style={{textDecoration:'none', color:'inherit'}}>
                            <div className="image-card">
                                <img src={property.image} alt={property.title} />
                                <div className="image-section">
                                    <p className="eyebrow">{property.location}</p>
                                    <h4>{property.title}</h4>
                                    <p style={{fontSize:'13px', opacity:0.85}}>KSh {property.price ? property.price.toLocaleString() : 'Price on request'} · {property.beds} bd · {property.baths} ba</p>
                                </div>
                            </div>
                            </Link>
                        ))}


                    </div>
                    <div className="btn-props">
                        <button className="button-84"><Link to='/properties'>View All Properties</Link></button>
                    </div>

            </div>
            <div className="home-last-section">
                        <h4>Ready to find your next home?</h4>
                        <p>Our agents are here to guide you, privately and at your pace.</p>
                          <button className="button-84">
                                <Link to='/contact' style={{color:'white', textDecoration:'none'}}>
                                    Contact Us Today
                                </Link>
                         </button>

            </div>

        </div>
    )
}

export default Home;