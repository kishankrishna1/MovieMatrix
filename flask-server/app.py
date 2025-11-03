import pickle
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from dotenv import load_dotenv
import pandas as pd

load_dotenv()

app = Flask(__name__)

CORS(app, resources={
    r"/api/*": {
        "origins": ["*"],
        "methods": ["GET", "POST"],
        "allow_headers": ["Content-Type"]
    }
})

TMDB_API_KEY = "cff9addd6599a29e5e283a3c981c454b"
TMDB_BASE_URL = "https://api.themoviedb.org/3/movie/"
TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w400/"

print("Loading ML models...")
try:
    with open('./model/movies_dict.pkl', 'rb') as f:
        movies = pd.DataFrame(pickle.load(f))
    with open('./model/similarity.pkl', 'rb') as f:
        similarity = pickle.load(f)
    print("Models loaded successfully!")
except FileNotFoundError as e:
    print(f"Error: Model files not found - {e}")
    movies = None
    similarity = None
except Exception as e:
    print(f"Error loading models: {e}")
    movies = None
    similarity = None

poster_cache = {}

def fetch_poster(movie_id):
    """Fetch movie poster from TMDB API with caching"""
    if movie_id in poster_cache:
        return poster_cache[movie_id]
    
    try:
        url = f"{TMDB_BASE_URL}{movie_id}?api_key={TMDB_API_KEY}&language=en-US"
        response = requests.get(url, timeout=5)
        response.raise_for_status()
        data = response.json()

        poster_path = data.get('poster_path')
        if poster_path:
            full_url = f"{TMDB_IMAGE_BASE_URL}{poster_path}"
            poster_cache[movie_id] = full_url
            return full_url
        else:
            return None
    except requests.exceptions.RequestException as e:
        print(f"Error fetching poster for movie_id {movie_id}: {e}")
        return None



@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "models_loaded": movies is not None and similarity is not None
    }), 200


@app.route('/api/movies', methods=['GET'])
def get_movies():
    """Get list of all available movies"""
    if movies is None:
        return jsonify({"error": "Models not loaded"}), 500
    
    try:
        movie_list = movies['title'].tolist()
        return jsonify({
            "movies": movie_list,
            "count": len(movie_list)
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/recommend', methods=['POST'])
def recommend():
    """Get movie recommendations based on selected movie"""
    if movies is None or similarity is None:
        return jsonify({"error": "Models not loaded"}), 500
    
    try:
        # Get movie name from request
        data = request.get_json()
        
        if not data or 'movie' not in data:
            return jsonify({"error": "Movie name is required"}), 400
        
        movie_name = data['movie']
        
        # Check if movie exists
        movie_matches = movies[movies['title'] == movie_name]
        if movie_matches.empty:
            return jsonify({"error": f"Movie '{movie_name}' not found"}), 404
        
        # Get movie index
        movie_index = movie_matches.index[0]
        
        # Calculate similarity distances
        distances = sorted(
            list(enumerate(similarity[movie_index])),
            reverse=True,
            key=lambda x: x[1]
        )
        
        # Get top 5 recommendations (excluding the movie itself)
        recommendations = []
        for i in distances[1:6]:
            movie_data = movies.iloc[i[0]]
            movie_id = int(movie_data.id)
            title = movie_data.title
            poster_url = fetch_poster(movie_id)
            
            recommendations.append({
                "id": movie_id,
                "title": title,
                "poster": poster_url,
                "similarity_score": float(i[1])
            })
        
        return jsonify({
            "selected_movie": movie_name,
            "recommendations": recommendations
        }), 200
        
    except Exception as e:
        print(f"Error in recommend endpoint: {e}")
        return jsonify({"error": str(e)}), 500

@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found"}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error"}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)












# ----------------------------------------------------------------------------------
# from flask import Flask, jsonify
# from flask_cors import CORS


# app  = Flask(__name__)
# cors = CORS(app, origins="*")


# @app.route('/')
# def hello_world():  
#     return 'Hello, World!'

# @app.route("/api/users", methods=['GET'])
# def users():
#     return jsonify(
#             { "users": ["Alice", "Bob", "Charlie", "Kishan", "Deepak"]  } 
#         )

# if __name__ == '__main__':
#     # app.run(debug=True, port=8080)
#     app.run(host='127.0.0.1', port=8080, debug=True)

