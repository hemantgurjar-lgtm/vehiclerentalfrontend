import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, MapPin, Search } from 'lucide-react';
import { Input, Select } from '../common/input';
import { Button } from '../common/Button';
import { LOCATIONS } from '../../data/vehicles';

// The hero search widget. Submits into the browse page via query params so
// the results page can pick the state up on mount.
export function SearchBar() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [type, setType] = useState('all');
  const [location, setLocation] = useState('');

  function submit() {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (type === 'car') params.set('category', 'car');
    else if (type === 'bike') params.set('category', 'bike');
    if (location) params.set('location', location);
    navigate(`/browse?${params.toString()}`);
  }

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:p-4">
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Search size={14} /> What are you looking for?
          </label>
          <Input
            placeholder="Car, bike, brand…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </div>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Car size={14} /> Type
          </label>
          <Select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">Cars &amp; Bikes</option>
            <option value="car">Cars</option>
            <option value="bike">Bikes</option>
          </Select>
        </div>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <MapPin size={14} /> Location
          </label>
          <Select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Anywhere</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </div>
        <Button size="lg" onClick={submit} leftIcon={<Search size={18} />}>
          Search
        </Button>
      </div>
    </div>
  );
}
