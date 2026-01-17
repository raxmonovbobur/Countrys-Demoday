import React from 'react';
// 1. Kerakli hook va komponentlarni import qilamiz
import { useLocation, Link } from 'react-router-dom'; 

const CountryCard = ({ country }) => {
    const location = useLocation();

    const handleClick = () => {
        // window.scrolly emas, window.scrollY bo'lishi kerak (Katta Y)
        sessionStorage.setItem("homeScroll", String(window.scrollY || 0));
        // homePaht emas, homePath deb yozishni maslahat beraman
        sessionStorage.setItem("homePath", location.pathname);
    }

    return (
        // bg-basee-100 emas, bg-base-100; shadow-x1 emas, shadow-xl
        <div className='card w-80 bg-base-100 shadow-xl hover:shadow-2xl'>
            <figure>
                <img src={country.flags.svg} alt={country.name.common} className='h-44 w-full object-cover' />
            </figure>
            <div className='card-body'>
                <h2 className='card-title text-lg font-bold'>{country.name.common}</h2>
                <p>Population: {country.population.toLocaleString()}</p>
                <p>Region: {country.region}</p>
                <p>Capital: {country.capital?.[0] || 'N/A'}</p>
                
                <div className='card-actions justify-end mt-4'>
                    <Link to={`/country/${country.name.common}`}>
                        {/* Faqat bitta tugma qoldirildi va unga handleClick biriktirildi */}
                        <button onClick={handleClick} className='btn btn-primary btn-sm'>
                            Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default CountryCard;