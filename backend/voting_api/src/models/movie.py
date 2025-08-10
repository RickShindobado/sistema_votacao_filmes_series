from src.models.user import db

class Movie(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(200), nullable=False)
    genero = db.Column(db.String(100), nullable=False)
    descricao = db.Column(db.Text, nullable=True)
    imagem = db.Column(db.String(500), nullable=False)
    gostei = db.Column(db.Integer, default=0)
    naoGostei = db.Column(db.Integer, default=0)

    def __repr__(self):
        return f'<Movie {self.titulo}>'

    def to_dict(self):
        return {
            'id': self.id,
            'titulo': self.titulo,
            'genero': self.genero,
            'descricao': self.descricao,
            'imagem': self.imagem,
            'gostei': self.gostei,
            'naoGostei': self.naoGostei
        }

