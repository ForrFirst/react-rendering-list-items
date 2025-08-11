/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import movies from "../data/movies";

const containerStyle = css`
  padding: 2rem;
  text-align: center;
  background-color: #FDFBFB;
  min-height: 100vh;
`;

const headerStyle = css`
  font-size: 2rem;
  margin-bottom: 3rem;
  font-weight: 600;
`;

const listSectionStyle = css`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  align-items: center;
`;

const movieCardStyle = css`
  background: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border-radius: 10px;
  padding: 1.5rem;
  max-width: 400px;
  width: 100%;
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
`;

const movieImageStyle = css`
  width: 120px;
  height: 90px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
`;

const movieInfoStyle = css`
  text-align: left;
  font-size: 1.2rem;
  color: #222;
  line-height: 1.4;
`;

const genreTagStyle = css`
  display: inline-block;
  background-color: #EAAC99;
  color: black;
  padding: 0.2rem 0.7rem;
  border-radius: 10px;
  margin-right: 0.5rem;
  font-weight: 500;
  font-size: 0.85rem;
`;

export default function MovieList() {
  return (
    <div css={containerStyle}>
      <h1 css={headerStyle}>Movie List Section</h1>
      <div css={listSectionStyle}>
        {movies.map((movie) => (
          <div css={movieCardStyle} key={movie.title}>
            <img src={movie.image} alt={movie.title} css={movieImageStyle} />
            <div css={movieInfoStyle}>
              <div><strong>Title:</strong> {movie.title}</div>
              <div><strong>Year:</strong> {movie.year}</div>
              <div><strong>Runtime:</strong> {movie.runtime}</div>
              <div>
                <strong>Genres:</strong>{' '}
                {movie.genres.map((genre) => (
                  <span key={genre} css={genreTagStyle}>{genre}</span>
                ))}
              </div>
              <div><strong>IMDB Ratings:</strong> {movie.imdbRating}</div>
              <div><strong>IMDB Votes:</strong> {movie.imdbVotes}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
