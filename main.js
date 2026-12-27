const searchBtn = document.getElementById('searchBtn');
const movieInput = document.getElementById('movieInput');
const moviesContainer = document.getElementById('moviesContainer');
const errorMessage = document.getElementById('error');
const API_KEY = '348c3bf9';

searchBtn.addEventListener('click', () => {
    const query = movieInput.value.trim();
    moviesContainer.innerHTML = '';
    errorMessage.textContent = '';
    if (!query) {
        errorMessage.textContent = 'Please enter a movie name.';
        return;
    }
    fetchMovies(query);
});

async function fetchMovies(query) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        if (data.Response === 'False') {
            errorMessage.textContent = data.Error;
            return;
        }
        displayMovies(data.Search);
    } catch (error) {
        errorMessage.textContent = 'Failed to fetch movies. Please try again later.';
    }
}

function displayMovies(movies) {
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${movie.Title}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p><strong>Year:</strong> ${movie.Year}</p>
                <p><strong>Type:</strong> ${movie.Type}</p>
            </div>
        `;
        moviesContainer.appendChild(movieCard);
    });
}
