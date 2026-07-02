import { Link } from 'react-router-dom';

interface Car {
  id: string;
  make: string;
  model: string;
  imageUrl?: string;
  safetyRating: number;
}

export default function BrowseCard({ car, onRemove }: { car: Car, onRemove?: () => void }) {
  return (
    <div className="browse-card">
      {onRemove && (
        <button 
          onClick={(e) => { e.preventDefault(); onRemove(); }}
          style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 10, background: 'rgba(0,0,0,0.5)', color: 'white', borderRadius: '50%', padding: '0.5rem', cursor: 'pointer', border: 'none' }}
          title="Remove from shortlist"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      )}
      <img 
        src={car.imageUrl || 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80'} 
        alt={`${car.make} ${car.model}`}
        className="browse-card-img"
      />
      
      <div className="browse-card-overlay">
        <div className="browse-card-badge">
          {car.safetyRating >= 4 ? 'APPROVED' : 'INSPECTED'}
        </div>
        <h2 className="browse-card-title">
          {car.make} {car.model}
        </h2>
        
        <Link to={`/car/${car.id}`} className="browse-card-btn">
          &rarr; EXPLORE
        </Link>
      </div>
    </div>
  );
}
