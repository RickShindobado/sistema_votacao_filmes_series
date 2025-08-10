from flask import Blueprint, request, jsonify
from src.models.user import db
from src.models.movie import Movie

movie_bp = Blueprint('movie', __name__)

@movie_bp.route('/movies', methods=['GET'])
def get_movies():
    """Lista todos os filmes ou séries com os votos atuais."""
    movies = Movie.query.all()
    return jsonify([movie.to_dict() for movie in movies])

@movie_bp.route('/movies', methods=['POST'])
def create_movie():
    """Cadastra um novo filme ou série."""
    data = request.get_json()
    
    if not data or 'titulo' not in data or 'genero' not in data or 'imagem' not in data:
        return jsonify({'error': 'Título, gênero e imagem são obrigatórios'}), 400
    
    movie = Movie(
        titulo=data['titulo'],
        genero=data['genero'],
        descricao=data.get('descricao', ''),
        imagem=data['imagem']
    )
    
    db.session.add(movie)
    db.session.commit()
    
    return jsonify(movie.to_dict()), 201

@movie_bp.route('/movies/<int:movie_id>/vote', methods=['POST'])
def vote_movie(movie_id):
    """Registra voto positivo ou negativo por item."""
    data = request.get_json()
    
    if not data or 'tipo_voto' not in data:
        return jsonify({'error': 'Tipo de voto é obrigatório'}), 400
    
    movie = Movie.query.get_or_404(movie_id)
    
    if data['tipo_voto'] == 'gostei':
        movie.gostei += 1
    elif data['tipo_voto'] == 'naoGostei':
        movie.naoGostei += 1
    else:
        return jsonify({'error': 'Tipo de voto inválido. Use "gostei" ou "naoGostei"'}), 400
    
    db.session.commit()
    
    return jsonify(movie.to_dict())

@movie_bp.route('/total_votes', methods=['GET'])
def get_total_votes():
    """Exibe os totais gerais de votos positivos e negativos."""
    total_gostei = db.session.query(db.func.sum(Movie.gostei)).scalar() or 0
    total_naoGostei = db.session.query(db.func.sum(Movie.naoGostei)).scalar() or 0
    
    return jsonify({
        'total_gostei': total_gostei,
        'total_naoGostei': total_naoGostei
    })

