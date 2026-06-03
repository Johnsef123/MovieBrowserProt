import { movies } from "../dataset/data.js";

const movieGrid = document.getElementById("home-movie-grid")
const movieList = movies;


function getFilterFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("filter");
}

function getMoviesToDisplay() {
  const filter = getFilterFromUrl();

  if (filter === "popular") {
    const title = document.getElementById("movie-section-title");
    title.innerHTML = "Popular";
    return [...movies].sort((a, b) => b.popularity - a.popularity);
  }

  if (filter === "latest") {
    const title = document.getElementById("movie-section-title");
    title.innerHTML = "Latest";
    return [...movies].sort((a, b) => b.year - a.year);
  }

  if (filter === "watchlist") {
    const title = document.getElementById("movie-section-title");
    title.innerHTML = "WatchList";
    return movies.filter((movie) => movie.watchlist === true);
  }
  return movies;
}



function renderMovies() {
    const moviesDisplayed = getMoviesToDisplay();
    movieGrid.innerHTML = "";

    moviesDisplayed.forEach((movie) => {
        const card = document.createElement("a");

        card.className = "movie-card";
        card.href = "movieDetails.html";

        card.innerHTML = `
        <div class="poster">
            <img src="${movie.posterUrl}" alt="${movie.title} poster"/>
          </div>
        <div class="movie-body">  

            <h3>${movie.title}</h3>
            <p>${movie.genre} • ${movie.year}</p>
            <p><svg xmlns="http://www.w3.org/2000/svg"
             width="16" height="16" fill="currentColor"
             class="bi bi-star" viewBox="0 0 16 16"><path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
            </svg> ${movie.rating} • Popularity ${movie.popularity}</p>
        </div>
        `;

        movieGrid.appendChild(card);
    });
}

renderMovies();
console.log("test");