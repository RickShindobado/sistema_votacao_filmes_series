## Componentes do Frontend (React)

### App.js (Componente Principal)
- Gerencia o estado global da aplicação (lista de filmes/séries, totais de votos).
- Renderiza os componentes `MovieList` e `AddMovieForm`.
- Lida com a comunicação com a API do backend.

### MovieList.js (Lista de Filmes/Séries)
- Recebe a lista de filmes/séries como propriedade.
- Mapeia e renderiza o componente `MovieCard` para cada item.
- Exibe os totais gerais de votos positivos e negativos.

### MovieCard.js (Cartão de Filme/Série Individual)
- Recebe os detalhes de um filme/série como propriedade.
- Exibe Título, Gênero, Descrição e Imagem.
- Contém botões "Gostei" e "Não Gostei".
- Exibe os totais de votos positivos e negativos para o item específico.
- Lida com a lógica de votação e atualização do estado.

### AddMovieForm.js (Formulário de Cadastro de Filmes/Séries)
- Formulário para adicionar novos filmes/séries.
- Campos: Título, Gênero, Imagem (URL), Descrição (opcional).
- Lida com a submissão do formulário e envia os dados para a API.


