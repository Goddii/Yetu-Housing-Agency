import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Properties.css';
import { getProperty } from '../api';

function PropertyList() {
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    useEffect(() => {
    const fetchProperty = async () => {
        try {
            const data = await getProperty(id)
            setProperty(data)
            setLoading(false)
        } catch (err) {
            console.error('Error:', err)
            setLoading(false)
        }
    }
    fetchProperty()
    }, [id])

    if (loading) {
        return <div style={{ padding: '40px', textAlign:'center', color:'var(--muted)' }}>Loading residence...</div>;
    }

    if (!property) {
        return <div style={{ padding: '40px', textAlign:'center' }}>Residence not found</div>;
    }

    return (
        <div className="properties-section" style={{paddingTop:'32px'}}>
            <div className="link-back" style={{marginBottom:'20px'}}>
                <Link to='/properties'><i className="fas fa-arrow-left" style={{marginRight:'8px'}}></i>Back to residences</Link>
            </div>

            <div className="image-prop-card">
                <img src={property.image} alt={property.title} />
                <h2>{property.title}</h2>
                <h3>{property.location} · {property.type ? property.type.charAt(0).toUpperCase() + property.type.slice(1) : ''}</h3>
                <h5>KSh {property.price ? property.price.toLocaleString() : 'Price on request'}</h5>
                <p>{property.beds} beds · {property.baths} baths · {property.sqft} sqft</p>
                <p>{property.description}</p>

                <div style={{display:'flex', gap:'12px', marginTop:'28px', flexWrap:'wrap'}}>
                    <Link to='/contact'>
                        <button className="button-84">Arrange a viewing</button>
                    </Link>
                    <Link to='/favourites'>
                        <button className="button-84" style={{background:'transparent', color:'var(--ink)', border:'1px solid var(--line)', boxShadow:'none'}}>Save to shortlist</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default PropertyList;