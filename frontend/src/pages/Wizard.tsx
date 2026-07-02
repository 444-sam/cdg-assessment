import { useState } from 'react';
import toast from 'react-hot-toast';
import BrowseCard from '../components/BrowseCard';
import { API_URL } from '../config';

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ budget: '', priority: 'Family/Space', bodyType: 'Any' });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const submitWizard = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, userId: 'mock-user-123' })
      });
      const data = await res.json();
      setResults(data);
      setStep(4);
    } catch (e) {
      toast.error('Error fetching recommendations');
    }
    setLoading(false);
  };

  return (
    <div className="w-full animate-fade-in">
      {step < 4 && (
        <div className="max-w-3xl mx-auto px-4 mb-16 mt-8">
          <div className="text-sm font-extrabold text-primary mb-4 tracking-widest uppercase">Step {step} of 3</div>
          <div className="w-full h-1 bg-gray-200">
            <div 
              className="bg-primary h-full transition-all duration-500" 
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="max-w-3xl mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-12">What's your maximum budget?</h2>
          <input 
            type="number" 
            className="input mb-8" 
            placeholder="e.g. 35000"
            value={answers.budget}
            onChange={e => setAnswers({...answers, budget: e.target.value})}
          />
          <div className="flex justify-center mt-8">
            <button className="btn btn-primary" onClick={() => setStep(2)}>Next Step &rarr;</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-3xl mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-12">What do you care about most?</h2>
          <select 
            className="select mb-8"
            value={answers.priority}
            onChange={e => setAnswers({...answers, priority: e.target.value})}
          >
            <option>Fuel Efficiency</option>
            <option>Safety</option>
            <option>Performance</option>
            <option>Family/Space</option>
          </select>
          <div className="flex justify-between mt-8">
            <button className="btn btn-outline" onClick={() => setStep(1)}>&larr; Back</button>
            <button className="btn btn-primary" onClick={() => setStep(3)}>Next Step &rarr;</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-3xl mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-12">Preferred body type?</h2>
          <select 
            className="select mb-8"
            value={answers.bodyType}
            onChange={e => setAnswers({...answers, bodyType: e.target.value})}
          >
            <option>Any</option>
            <option>Sedan</option>
            <option>SUV</option>
            <option>Hatchback</option>
            <option>Coupe</option>
          </select>
          <div className="flex justify-between mt-8">
            <button className="btn btn-outline" onClick={() => setStep(2)}>&larr; Back</button>
            <button className="btn btn-primary" onClick={submitWizard} disabled={loading}>
              {loading ? 'ANALYZING...' : 'SHOW MATCHES'}
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="animate-fade-in w-full">
          <div className="py-16 text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-widest mb-4">Your Matches</h2>
            <p className="text-xl text-secondary">Based on your preferences, here is your confident shortlist.</p>
          </div>
          
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full">
              {results.map((car: any) => (
                <BrowseCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center text-secondary py-16">No perfect matches found. Try adjusting your criteria.</div>
          )}

          <div className="mt-16 text-center pb-16">
            <button className="btn btn-outline" onClick={() => { setStep(1); setResults([]); }}>Start Over</button>
          </div>
        </div>
      )}
    </div>
  );
}
