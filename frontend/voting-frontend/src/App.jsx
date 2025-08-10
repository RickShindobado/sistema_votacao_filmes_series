import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx';
import MovieList from './components/MovieList';
import AddMovieForm from './components/AddMovieForm';
import './App.css';

const API_BASE_URL = '/api';

function App() {
  const [movies, setMovies] = useState([]);
  const [totalVotes, setTotalVotes] = useState({ total_gostei: 0, total_naoGostei: 0 });
  const [loading, setLoading] = useState(true);

  // Carregar filmes e totais ao inicializar
  useEffect(() => {
    loadMovies();
    loadTotalVotes();
  }, []);

  const loadMovies = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies`);
      if (response.ok) {
        const data = await response.json();
        setMovies(data);
      }
    } catch (error) {
      console.error('Erro ao carregar filmes:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTotalVotes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/total_votes`);
      if (response.ok) {
        const data = await response.json();
        setTotalVotes(data);
      }
    } catch (error) {
      console.error('Erro ao carregar totais:', error);
    }
  };

  const handleVote = async (movieId, tipoVoto) => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies/${movieId}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tipo_voto: tipoVoto }),
      });

      if (response.ok) {
        const updatedMovie = await response.json();
        
        // Atualizar o filme na lista
        setMovies(prevMovies =>
          prevMovies.map(movie =>
            movie.id === movieId ? updatedMovie : movie
          )
        );
        
        // Recarregar totais
        loadTotalVotes();
      }
    } catch (error) {
      console.error('Erro ao votar:', error);
      throw error;
    }
  };

  const handleAddMovie = async (movieData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
      });

      if (response.ok) {
        const newMovie = await response.json();
        setMovies(prevMovies => [...prevMovies, newMovie]);
      }
    } catch (error) {
      console.error('Erro ao adicionar filme:', error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Sistema de Votação
          </h1>
          <p className="text-xl text-muted-foreground">
            Filmes e Séries
          </p>
        </header>

        <Tabs defaultValue="movies" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger value="movies">Filmes e Séries</TabsTrigger>
            <TabsTrigger value="add">Adicionar Novo</TabsTrigger>
          </TabsList>
          
          <TabsContent value="movies" className="space-y-6">
            <MovieList
              movies={movies}
              totalVotes={totalVotes}
              onVote={handleVote}
            />
          </TabsContent>
          
          <TabsContent value="add">
            <AddMovieForm onAddMovie={handleAddMovie} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
