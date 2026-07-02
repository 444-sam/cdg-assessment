import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import BrowseCard from '../components/BrowseCard';
import { API_URL } from '../config';

export default function Shortlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchShortlist = () => {
    fetch(`${API_URL}/api/shortlist?userId=mock-user-123`)
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchShortlist();
  }, []);

  const remove = async (id: string) => {
    try {
      await fetch(`${API_URL}/api/shortlist/${id}`, { method: 'DELETE' });
      setItems(items.filter((i: any) => i.id !== id)); toast.success('Removed from shortlist');
    } catch (e) {
      toast.error('Failed to remove');
    }
  };

  return (
    <div className="animate-fade-in w-full">
      <div className="py-16 text-center">
        <h1 className="text-4xl font-extrabold uppercase tracking-widest mb-4">My Shortlist</h1>
      </div>
      
      {loading ? (
        <div className="text-center text-secondary">Loading...</div>
      ) : items.length === 0 ? (
        <div className="text-center text-secondary py-16">
          Your shortlist is empty. Try the <a href="/wizard" className="text-primary font-bold">Wizard</a> to find matches!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full">
          {items.map((item: any) => (
            <BrowseCard key={item.id} car={item.car} onRemove={() => remove(item.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
