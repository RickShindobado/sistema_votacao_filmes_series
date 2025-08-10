import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Plus } from 'lucide-react';

const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    genero: '',
    imagem: '',
    descricao: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.titulo || !formData.genero || !formData.imagem) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddMovie(formData);
      setFormData({
        titulo: '',
        genero: '',
        imagem: '',
        descricao: ''
      });
    } catch (error) {
      console.error('Erro ao adicionar filme:', error);
      alert('Erro ao adicionar filme. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Adicionar Novo Filme/Série</span>
        </CardTitle>
        <CardDescription>
          Preencha os dados para adicionar um novo filme ou série à lista
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título *</Label>
              <Input
                id="titulo"
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                placeholder="Digite o título do filme/série"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="genero">Gênero *</Label>
              <Input
                id="genero"
                name="genero"
                value={formData.genero}
                onChange={handleChange}
                placeholder="Ex: Ação, Comédia, Drama"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="imagem">URL da Imagem *</Label>
            <Input
              id="imagem"
              name="imagem"
              type="url"
              value={formData.imagem}
              onChange={handleChange}
              placeholder="https://exemplo.com/imagem.jpg"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              placeholder="Breve descrição do filme/série (opcional)"
              rows={3}
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Adicionando...' : 'Adicionar Filme/Série'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddMovieForm;

