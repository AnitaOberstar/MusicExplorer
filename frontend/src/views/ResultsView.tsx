import type { Track } from '../types/Track';

type ResultsViewProps = {
  results: {
    artist: string;
    country: string;
    tracks: Track[];
  } | null;
};

export default function ResultsView({ results }: ResultsViewProps) {
    console.log("ResultsView results:", results); // Debugging line
  if (!results || !results.tracks) return null;

  return (
    <div className="container my-4">
      <h4 className="mb-3">
        Top Tracks for <strong>{results.artist}</strong> in {results.country}
      </h4>

      <div className="row">
        {results?.tracks.map(t => (
          console.log("Rendering track:", t), // Debugging line
          <div className="col-md-6 col-lg-4 mb-4" key={t.id || t.name}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{t.name}</h5>

                {t.image ? (
                  <img
                    src={t.image}
                    alt={t.album}
                    className="card-img-top"
                  />
                ) : (
                  <p className="text-muted">No album image available</p>
                )}
                <div className="mt-2">
                  {t.external_urls?.spotify ? (
                  <a
                    href={t.external_urls.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline-success ms-2"
                  >
                    Play on Spotify
                  </a>
                ) : (
                  <span className="text-muted ms-2">No Spotify link</span>
                )}
              </div>
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
