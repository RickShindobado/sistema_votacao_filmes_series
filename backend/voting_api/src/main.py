import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.models.user import db
from src.models.movie import Movie
from src.routes.user import user_bp
from src.routes.movie import movie_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Habilitar CORS para permitir requisições do frontend
CORS(app)

app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(movie_bp, url_prefix='/api')

# uncomment if you need to use database
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)
with app.app_context():
    db.create_all()
    
    # Adicionar dados iniciais se não existirem
    if Movie.query.count() == 0:
        initial_movies = [
            Movie(titulo="Vingadores: Ultimato", genero="Ação", 
                  descricao="Os heróis restantes se unem para desfazer as ações de Thanos.",
                  imagem="https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"),
            Movie(titulo="Stranger Things", genero="Ficção Científica", 
                  descricao="Um grupo de crianças enfrenta forças sobrenaturais em uma pequena cidade.",
                  imagem="https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"),
            Movie(titulo="The Office", genero="Comédia", 
                  descricao="Mockumentário sobre funcionários de uma empresa de papel.",
                  imagem="https://image.tmdb.org/t/p/w500/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg"),
            Movie(titulo="Breaking Bad", genero="Drama", 
                  descricao="Um professor de química se torna fabricante de metanfetamina.",
                  imagem="https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"),
            Movie(titulo="Parasita", genero="Thriller", 
                  descricao="Uma família pobre se infiltra na vida de uma família rica.",
                  imagem="https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg")
        ]
        
        for movie in initial_movies:
            db.session.add(movie)
        db.session.commit()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
