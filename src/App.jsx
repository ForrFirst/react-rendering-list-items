import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        {
          movies.map((item)=>{
            return (
              <article className="movie-card" key={item.title.concat(item.year,item.director)}>
                <div className="movie-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="movie-info">
                  <h3 className="movie-title">{item.title}</h3>
                  <p className="movie-year">Year: {item.year}</p>
                  <p className="movie-runtime">Runtime: {item.runtime}</p>
                  <div className="movie-genres">
                    {item.genres.map((genre, index) => (
                      <span key={index} className="genre-tag">{genre}</span>
                    ))}
                  </div>
                  <p className="movie-rating">IMDB Ratings: {item.imdbRating}</p>
                  <p className="movie-votes">IMDB Votes: {item.imdbVotes}</p>
                </div>
              </article>
            )
          })
        }
      </section>
    </div>
  );
}

export default App;
