## Endpoints da API (Flask)

### Filmes/Séries

- **GET /movies**: Lista todos os filmes ou séries com os votos atuais.
  - Resposta: `[{'id': 1, 'titulo': 'Filme 1', 'genero': 'Ação', 'descricao': 'Descrição do Filme 1', 'imagem': 'url_imagem_1', 'gostei': 10, 'naoGostei': 2}, ...]`

- **POST /movies**: Cadastra um novo filme ou série.
  - Corpo da requisição: `{'titulo': 'Novo Filme', 'genero': 'Comédia', 'imagem': 'url_nova_imagem', 'descricao': 'Descrição opcional'}`
  - Resposta: `{'id': 3, 'titulo': 'Novo Filme', 'genero': 'Comédia', 'descricao': 'Descrição opcional', 'imagem': 'url_nova_imagem', 'gostei': 0, 'naoGostei': 0}`

### Votação

- **POST /movies/<id>/vote**: Registra voto positivo ou negativo por item.
  - Corpo da requisição: `{'tipo_voto': 'gostei'}` ou `{'tipo_voto': 'naoGostei'}`
  - Resposta: `{'id': 1, 'titulo': 'Filme 1', 'gostei': 11, 'naoGostei': 2}` (item atualizado)

### Totais Gerais

- **GET /total_votes**: Exibe os totais gerais de votos positivos e negativos.
  - Resposta: `{'total_gostei': 50, 'total_naoGostei': 15}`


