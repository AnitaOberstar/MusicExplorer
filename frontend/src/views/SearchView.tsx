import { useState } from 'react';

type SearchViewProps = {
  onSearch: (artist: string, country?: string) => void;
};


export default function SearchView({ onSearch }: SearchViewProps) {
  const [artist, setArtist] = useState('');
  const [country, setCountry] = useState('');

  const handleSearch = async () => {
    try {
      await onSearch(artist, country);
      setArtist('');
      setCountry('');
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  return (
    <div className="container my-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title mb-4">Search Artist</h4>

          <div className="row align-items-center mb-3">
            <div className="col-md-2">
              <label className="form-label">Artist Name</label>
            </div>
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Enter artist name"
                value={artist}
                onChange={e => setArtist(e.target.value)}
              />
            </div>
            <div className="col-md-2">  </div>
          </div>

          <div className="row align-items-center mb-3">
            <div className="col-md-2">
              <label className="form-label">Country (optional)</label>
            </div>
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Enter country"
                value={country}
                onChange={e => setCountry(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <div className="d-flex justify-content-end">
                <button
                  className="btn btn-primary px-4"
                  disabled={!artist}
                  onClick={handleSearch}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
