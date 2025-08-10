import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

const MovieCard = ({ movie, onVote }) => {
  const [isVoting, setIsVoting] = useState(false);

  const handleVote = async (tipoVoto) => {
    setIsVoting(true);
    try {
      await onVote(movie.id, tipoVoto);
    } catch (error) {
      console.error('Erro ao votar:', error);
    } finally {
      setIsVoting(false);
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="aspect-[3/4] w-full mb-3 overflow-hidden rounded-md">
          <img
            src={movie.imagem}
            alt={movie.titulo}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400?text=Sem+Imagem';
            }}
          />
        </div>
        <CardTitle className="text-lg font-bold">{movie.titulo}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {movie.genero}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {movie.descricao}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-4 text-sm">
            <span className="flex items-center space-x-1 text-green-600">
              <ThumbsUp className="w-4 h-4" />
              <span>{movie.gostei}</span>
            </span>
            <span className="flex items-center space-x-1 text-red-600">
              <ThumbsDown className="w-4 h-4" />
              <span>{movie.naoGostei}</span>
            </span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-green-600 border-green-600 hover:bg-green-50"
            onClick={() => handleVote('gostei')}
            disabled={isVoting}
          >
            <ThumbsUp className="w-4 h-4 mr-1" />
            Gostei
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-red-600 border-red-600 hover:bg-red-50"
            onClick={() => handleVote('naoGostei')}
            disabled={isVoting}
          >
            <ThumbsDown className="w-4 h-4 mr-1" />
            Não Gostei
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieCard;

