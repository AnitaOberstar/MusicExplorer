import SearchView from './views/SearchView';
import ResultsView from './views/ResultsView';
import ChatView from './views/ChatView';
import { useSearchViewModel } from './viewmodels/useSearchViewModel';

export default function App() {
  const { results, error, performSearch } = useSearchViewModel();

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <h1 className="text-center mb-4">Music Explorer</h1>

        <SearchView onSearch={performSearch} />
        {error && (
          <div className="alert alert-danger my-3">
            {error}
          </div>
        )}
        <ResultsView results={results} />
        <ChatView />
      </div>
    </div>
  );
}
