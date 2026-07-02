import { useState, useEffect } from 'react';
import BrowseCard from '../components/BrowseCard';

import { API_URL } from '../config';

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/cars?userId=mock-user-123`)
      .then(res => res.json())
      .then(data => {
        setCars(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in w-full">
      {loading ? (
        <div className="text-center text-secondary py-16">Loading collection...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full">
          {cars.map((car: any) => (
            <BrowseCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
