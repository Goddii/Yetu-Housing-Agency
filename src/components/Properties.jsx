import { useState, useEffect } from 'react';
import './Properties.css';
import { Link } from 'react-router-dom';
import { getProperties } from '../api'

function Properties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favourites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favourites')
        return saved ? JSON.parse(saved) : []
    });
    const [filters, setFilters] = useState({
        location: '',
        price: '',
        type: ''
    });

    useEffect(() => {
    const fetchProperties = async () => {
        try {
            const data = await getProperties()
            setProperties(data)
            setLoading(false)
        } catch (err) {
            console.error('Error:', err)
            setLoading(false)
        }
    }
    fetchProperties()
    }, [])

    function handleFilterChnge(e) {
        setFilters({...filters, [e.target.name]: e.target.value})
    }
    
    const filteredProperty= properties.filter(property => {
        const locationMatch = property.location.toLowerCase().includes(filters.location.toLowerCase())

        let priceMatch = true
        if (filters.price === '0-200000000'){
            priceMatch = property.price < 200000000
        } else if (filters.price === '200000000-400000000') {
            priceMatch = property.price >= 200000000 && property.price <= 400000000
        } else if (filters.price === '400000000+') {
            priceMatch = property.price > 400000000
        }

        const typeMatch = filters.type === '' || property.type === filters.type

        return locationMatch && priceMatch && typeMatch


    })
    
    if (loading) {
        return <div>Loading properties...</div>;
    }

    function handleFavourite(e, property){
        e.preventDefault()
        e.stopPropagation()


        const existing = JSON.parse(localStorage.getItem('favourites') || '[]')
        const alreadySaved = existing.find(p => p.id === property.id)

        if (alreadySaved) {
            const updated = existing.filter(p => p.id !== property.id)
            localStorage.setItem('favourites',JSON.stringify(updated))
            setFavorites(updated)
        } else {
            const updated = [...existing,property]
            localStorage.setItem('favourites', JSON.stringify(updated))
            setFavorites(updated)
        }
    }

    return(
        <>
        
        <div className="properties-section">
            <div className="properties-header">
            <h1>Residences</h1>
            <p>Discover your perfect home among our curated collection.</p>
            </div>
            <div className="search-bar">
               <h2>Filters</h2>
               <div className="search-inputs">
                <label htmlFor="location"> Location: </label>
                <input type="text" id="location" name="location" value={filters.location} placeholder="Enter location" onChange={handleFilterChnge} />
                <label htmlFor="price">Price Range: </label> 
                <select type="text"  id="price" name="price" value={filters.price} placeholder="All prices" onChange={handleFilterChnge}>
                    <option value="">All prices</option>
                    <option value="0-200000000">Under KSh 200M</option>
                    <option value="200000000-400000000">KSh 200M - 400M</option>
                    <option value="400000000+">KSh 400M+</option>
                </select>
                <label htmlFor="property-type">Property Type: </label>
                <select id="property-type" name="type" value={filters.type} placeholder="All Types" onChange={handleFilterChnge}>
                    <option value="">All Types</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="condo">Condo</option>
                </select>
                </div>
                </div>
            <div>
                <Link to = '/listings'>
                <button className='button-84'
                style={{padding:'12px 22px',
                marginLeft:'20px',
                marginBottom:'20px',
                fontSize:'13px'}}>
                <i className="fas fa-plus" style={{marginRight:'8px'}}></i> Add Listing
                </button>
                </Link>
            </div>    
        </div>
        <div className="properties-listing">

            {loading && <p>Loading properties...</p>}

            {!loading && filteredProperty.length  === 0 && (
                <p style = {{padding:'10px'}}>No properties match your search</p>
            )}

            {filteredProperty.map( property => {
                const isFavourited = favourites.find(p => p.id === property.id)

                return (
                    <Link to={`/properties/${property.id}`} key={property.id} style={{textDecoration: 'none', color:'inherit'}} >
                        <div className='property-card'>
                            <img src={property.image} alt={property.title} />
                            <h3>{property.title}</h3>
                            <p>{property.location}</p>
                            <h5><i className="fas fa-bed"></i> {property.beds} beds, <i className="fas fa-bath"></i> {property.baths} baths - <i className="fas fa-ruler-combined"></i>{property.sqft} sqft</h5>

                            <button className={`fav-btn${isFavourited ? ' saved' : ''}`} onClick={(e) => handleFavourite(e,property)}>
                                <i className={`fas ${isFavourited ? 'fa-heart' : 'fa-heart'}`}></i>
                                {isFavourited ? 'Saved' : 'Save'}
                            </button>
                        </div>
                    </Link>
                )
            })}



        </div>
     
                
            </>
       
    )
}

export default Properties;