
# MovieMatrix (Movie Recommendation System)
This project demonstrates a Movie Recommendation System that utilizes content-based filtering to suggest movies similar to a user’s selected film. It analyzes key movie features such as genres, cast, crew, keywords, and overview to compute similarity using cosine similarity. The system fetches movie details and posters dynamically from the TMDB API, ensuring an interactive and visually appealing user experience. By leveraging machine learning and API integration, this project provides personalized movie recommendations, helping users easily discover movies aligned with their interests.

## Home Page

![App Screenshot](./frontend/public/home_page.png)
![App Screenshot](./frontend/public/recomended_movie.png)

### Project Workflow

```bash
    🧠  Data Processing (Jupyter)  
            ⬇️  
    📦  Pre-computed Models (Pickle)  
            ⬇️  
    ⚙️  Flask API (Instant Retrieval)  
            ⬇️  
    💻  React Frontend
            ⬇️  
    🎬  User Sees 5 Recommendations

```
## Data Processing 

- **Dataset:** 4,806 movies from TMDB (The Movie Database)
### Features :
- ***id*** — Unique numeric movie identifier (use for exact lookups and external API links).

- ***title*** — Movie name string for display and user selection (don’t use as the unique key).

- ***overview*** — Plot summary text that provides high-value semantic content for similarity.

- ***genres*** — List/strings of genres (strong categorical signal; normalize format before use).

- ***keywords*** — Thematic tags (fine-grained signals; parse stringified lists to tokens).

- ***cast*** — Top billed actors’ names (keep top 3–5 and join into a short token string).

- ***crew*** — Crew info (extract director only for best stylistic signal).

- ***tags*** — combined_features — Concatenated text (overview + genres + keywords + cast + crew) used for vectorization.

### Features Used :
- ***id*** 
- ***title*** 
- ***tags***

### Vectorization - Converting Text to Numbers
Vectorization is the process of converting text data into numerical vectors (arrays of numbers) so that machines can understand and process it mathematically for tasks like classification, clustering, or similarity comparison.

- **Matrix Dimensions**: 4,806 movies × 5,000 most common words

###  Similarity Matrix - Finding Similar Movies
Similarity measures how closely two items resemble each other based on their features or characteristics.

In a movie recommendation system, similarity tells how alike two movies are — for example, in terms of genre, actors, director, ratings, or plot.
- ***Cosine Similarity Formula***
```bash
   cos_similarity(A, B) = (A · B) / (||A|| × ||B||)
   Where:
      A · B = dot product (sum of element-wise multiplication)
      ||A|| = magnitude (length) of vector A
      ||B|| = magnitude (length) of vector B
```

## Complete Data Flow
```bash
User Action: Selects "Avatar" and clicks Recommend

1. FRONTEND (React)
├─ Send POST request with {'movie': 'Avatar'}
└─ Show loading skeleton screens

2. BACKEND (Flask)
├─ Load pre-computed models (instant)
├─ Find Avatar index: 0
├─ Get similarity scores from matrix
├─ Sort and get top 5
├─ Fetch posters from TMDB API
└─ Return JSON with recommendations

3. FRONTEND (React)
├─ Receive recommendations
├─ Replace skeleton with real content
├─ Show blur animation while images load
└─ Display 5 recommended movies

4. USER SEES
✓ Aliens vs Predator: Requiem (Match: 29%)
✓ Aliens (Match: 27%)
✓ Falcon Rising (Match: 26%)
✓ Independence Day (Match: 26%)
✓ Titan A.E. (Match: 25%)

```

## Frameworks, Libraries, and Tools used:

- ***Backend (Flask REST API)***: Handles request–response logic and connects frontend with the ML model.

- ***ML Model (scikit-learn)***: Performs feature extraction and calculates movie similarity.

- ***Database (Pickle files)***: Stores pre-trained ML models and processed data.

- ***Frontend (React)***: Provides an interactive user interface for users to view recommendations.



##  Run Application using Docker 
- ***steps 1:*** Create a file ***docker-compose.yml*** and paste bellow code.
        
 ```bash
services:
  backend:
    image: kishankrishna1004/moviematrix-backend:latest
    ports:
      - "5000:5000"
    networks:
      - app-network

  frontend:
    image: kishankrishna1004/moviematrix-frontend:latest
    ports:
      - "80:80"
    depends_on:
      - backend
    networks:
      - app-network

networks:
  app-network:
    driver: bridge

```
- ***steps 2:***  Run in terminal 
```bash
docker-compose up -d
```
- ***steps 3:***. Open your browser and visit:
```bash
Frontend:      http://localhost
Backend API:   http://localhost:5000
```
-  ***steps 4:*** Stop the application:
```bash
docker-compose down
```
