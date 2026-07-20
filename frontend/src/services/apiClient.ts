export async function searchArtist(artistName: string, countryName?: string) {
  return await fetch('http://localhost:4000/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ artistName, countryName })
  });
}

export async function getLatestSearches() {
  const res = await fetch('http://localhost:4000/api/searches/latest');
  return res.json();
}