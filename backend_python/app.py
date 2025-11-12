from flask import Flask, jsonify
from flask_cors import CORS 
import random

app = Flask(__name__)   
CORS(app)

@app.route("/api/lista_mesversario")
def lista_mesversario():
    lista_mesversario = {
        "Janeiro": "Safari",
        "Fevereiro": "Circo",
        "Março": "Fazendinha",
        "Abril": "Princesas",
        "Maio": "Super-Heróis",
        "Junho": "Festa Junina",
        "Julho": "Marítimo",
        "Agosto": "Dinossauros",
        "Setembro": "Jardim Encantado",
        "Outubro": "Halloween",
        "Novembro": "Floresta",
        "Dezembro": "Natal"
    }

    mes_aleatorio = random.choice(list(lista_mesversario.keys()))
    tema_aleatorio = lista_mesversario[mes_aleatorio]
    
    print(f'Mês: {mes_aleatorio} e Tema: {tema_aleatorio}')

    return jsonify({
        "mes": mes_aleatorio,
        "tema": tema_aleatorio
    })

if __name__ == "__main__":
    app.run(debug=True)