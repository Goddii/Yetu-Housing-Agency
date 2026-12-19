import { useState } from "react";
import { Link } from "react-router-dom";


function Favourites() {
    const [favourites, setFavourites] = useState(() => {
        const saved = localStorage.getItem('favourites')
        return saved ? JSON.parse(saved) : []
    })

    function handleRemove(id) {
        const updated = favourites.filter(p => p.id !== id)
        localStorage.setItem('favourites', JSON.stringify(updated))
        setFavourites(updated)
    }

    return (
        <div>
            <div className="listings-page-header">
                <h1>Saved Residences</h1>
                <p>Properties you have shortlisted.</p>

            </div>
            <div className="properties-listing" style={{ padding: '20px'}}>
                { favourites.length === 0 && (
                    <div style={{padding: '40px', textAlign: 'center'}}>
                        <p>You have no saved properties yet</p>
                        <Link to='/properties'>
                            <button className="button-84" style={{ marginTop: '20px'}}>
                                Browse Properties
                            </button>
                        </Link>
                    </div>
                )}

                {favourites.map(property => (
                    <div key={property.id} alt={'property.title'} className="property-card">
                        <img src={property.image} alt={property.title} />
                        <h3>{property.title}</h3>
                        <p>{property.location}</p>
                        <h5>KSh {property.price.toLocaleString()}</h5>
                        <p>{property.beds} beds</p>
                        <p>{property.baths} baths</p>
                        <p>{property.sqft} sqft</p>

                        <div style={{display: 'flex', gap:'10px', marginTop:'16px', flexWrap:'wrap'}}>
                            <Link to={`/properties/${property.id}`} style={{flex: 1, minWidth:'120px'}}>
                                <button className="button-84" style={{width: '100%', padding:'10px 16px', fontSize:'12px'}}>
                                    View Details
                                </button>
                            </Link>
                            <button className="button-84"
                            onClick={() => handleRemove(property.id)}
                            style={{flex: 1, minWidth:'120px', padding:'10px 16px', fontSize:'12px', background:'transparent', color:'var(--ink)', border:'1px solid var(--line)', boxShadow:'none'}}
                            >
                                Remove
                            </button>
                            <Link to={`/contact`} style={{flex: 1, minWidth:'120px'}}>
                                <button className="button-84" style={{width: '100%', padding:'10px 16px', fontSize:'12px'}}>
                                    Book a tour
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}

            </div>

        </div>
    )
}
export default Favourites