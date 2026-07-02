import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Heart, ArrowLeft, ChevronDown } from 'lucide-react';
import { API_URL } from '../config';

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [isShortlisted, setIsShortlisted] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`${API_URL}/api/cars/${id}`).then(r => r.json()),
      fetch(`${API_URL}/api/cars?userId=mock-user-123`).then(r => r.json())
    ]).then(([carData, allCars]) => {
      setCar(carData);
      const carInList = allCars.find((c: any) => c.id === id);
      if (carInList && carInList.isShortlisted) {
        setIsShortlisted(true);
      }
      setLoading(false);
    }).catch(() => {
      toast.error('Failed to load details');
      setLoading(false);
    });
  }, [id]);

  const addToShortlist = async () => {
    setAdding(true);
    try {
      const res = await fetch(`${API_URL}/api/shortlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carId: car.id, userId: 'mock-user-123' })
      });
      
      if (!res.ok) throw new Error('Already in shortlist');
      setIsShortlisted(true);
      toast.success('Added to shortlist');
    } catch (e) {
      toast.error('Could not add to shortlist');
    }
    setAdding(false);
  };

  if (loading) return <div className="text-center py-16 text-secondary">Loading details...</div>;
  if (!car) return <div className="text-center py-16 text-danger">Car not found</div>;

  return (
    <div className="animate-fade-in flex flex-col md:flex-row min-h-screen bg-white">
      {/* Left Column: Images */}
      <div className="w-full md:w-[60%] flex flex-col gap-4 relative">
        <div className="absolute top-8 left-8 z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors uppercase tracking-widest text-sm font-bold bg-black/40 px-5 py-3 rounded-full backdrop-blur-md">
            <ArrowLeft size={16} /> BACK TO BROWSE
          </Link>
        </div>
        
        <img 
          src={car.imageUrl || 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80'} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-[60vh] md:h-[85vh] object-cover"
        />
        
        {car.images?.map((img: any) => (
          <img 
            key={img.id}
            src={img.url} 
            alt="Additional angle"
            className="w-full h-[50vh] md:h-[75vh] object-cover"
          />
        ))}
      </div>
      
      {/* Right Column: Details */}
      <div className="w-full md:w-[40%] bg-white p-8 md:p-16 border-l border-gray-100">
        <div className="sticky top-24">
          <div className="text-sm font-extrabold text-primary mb-3 tracking-[0.2em] uppercase">{car.make}</div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider mb-2">{car.make} {car.model}</h1>
          <div className="text-secondary tracking-widest text-sm font-bold mb-10">{car.variant}</div>
          
          <div className="text-3xl font-black mb-12">${car.price.toLocaleString()}</div>
          
          <button 
            className={`w-full py-5 text-sm font-black tracking-widest uppercase transition-colors flex items-center justify-center gap-3 mb-16 border ${
              isShortlisted 
                ? 'bg-blue-900 text-gray-300 border-blue-900 cursor-default' 
                : 'bg-black text-white border-black hover:bg-gray-800'
            }`}
            onClick={addToShortlist}
            disabled={adding || isShortlisted}
          >
            <Heart size={18} className={isShortlisted ? 'fill-current text-gray-300' : ''} />
            {isShortlisted ? 'SHORTLISTED' : adding ? 'SAVING...' : 'SAVE TO SHORTLIST'}
          </button>

          <div className="flex flex-col gap-2">
            <details className="group border-b border-gray-200 pb-4 mb-4" open>
              <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-sm tracking-widest uppercase">
                DESCRIPTION
                <ChevronDown size={20} className="transition-transform group-open:rotate-180 text-secondary" />
              </summary>
              <p className="text-secondary text-sm leading-relaxed mt-6 mb-2">{car.description}</p>
            </details>

            <details className="group border-b border-gray-200 pb-4 mb-4" open>
              <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-sm tracking-widest uppercase">
                SPECIFICATIONS
                <ChevronDown size={20} className="transition-transform group-open:rotate-180 text-secondary" />
              </summary>
              <div className="flex flex-col gap-4 text-sm mt-6 mb-2">
                <div className="flex justify-between text-secondary">
                  <span className="tracking-widest uppercase">Body Type</span> 
                  <span className="font-bold text-black">{car.bodyType}</span>
                </div>
                <div className="flex justify-between text-secondary">
                  <span className="tracking-widest uppercase">Economy</span> 
                  <span className="font-bold text-black">{car.mileage} MPG</span>
                </div>
                <div className="flex justify-between text-secondary">
                  <span className="tracking-widest uppercase">Safety Rating</span> 
                  <span className="font-bold text-black">{car.safetyRating} / 5</span>
                </div>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4 mb-4">
              <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-sm tracking-widest uppercase">
                EXPERTLY SOURCED GLOBALLY
                <ChevronDown size={20} className="transition-transform group-open:rotate-180 text-secondary" />
              </summary>
              <p className="text-secondary text-sm leading-relaxed mt-6 mb-2">Each vehicle is carefully selected by our team of global experts to ensure it meets our rigorous standards for quality and performance.</p>
            </details>
            
            <details className="group border-b border-gray-200 pb-4 mb-4">
              <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-sm tracking-widest uppercase">
                OUR SEAL OF APPROVAL
                <ChevronDown size={20} className="transition-transform group-open:rotate-180 text-secondary" />
              </summary>
              <p className="text-secondary text-sm leading-relaxed mt-6 mb-2">Every vehicle undergoes a comprehensive 150-point inspection before it is listed, ensuring you get exactly what you pay for.</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
