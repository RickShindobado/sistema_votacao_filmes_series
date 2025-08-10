import MovieCard from './MovieCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

const MovieList = ({ movies, totalVotes, onVote }) => {
  return (
    <div className="space-y-6">
      {/* Totais Gerais */}
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Totais Gerais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center space-x-8">
            <div className="flex items-center space-x-2 text-green-600">
              <ThumbsUp className="w-5 h-5" />
              <span className="text-lg font-semibold">{totalVotes.total_gostei}</span>
            </div>
            <div className="flex items-center space-x-2 text-red-600">
              <ThumbsDown className="w-5 h-5" />
              <span className="text-lg font-semibold">{totalVotes.total_naoGostei}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Filmes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onVote={onVote}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;

