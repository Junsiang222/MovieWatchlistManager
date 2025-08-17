import React, { useState } from 'react';

// Test data - Do not modify
const movies = [
  { id: 1, title: "Alice" , genre:"Sci-Fi", watched: false },
  { id: 2, title: "Bob", genre:"Action", watched: true },
  { id: 3, title: "Charlie", genre:"Animation" , watched: false},
  { id: 4, title: "Diana", genre:"Sci-Fi", watched: true },
  { id: 5, title: "Edward" ,genre:"Sci-Fi", watched: false }
];

function App() {
  // Your code here
 const [watchlist, setWatchlist] = useState([]);
 function addToWatchlist(movie) {if (!watchlist.find(m => m.id === movie.id)) {setWatchlist([...watchlist, { ...movie }]); }}
 function toggleWatched(id) {setWatchlist(watchlist.map(movie =>movie.id === id ? { ...movie, watched: !movie.watched } : movie ));}
 


  return (
  <div>
    <h2>All Movies</h2>
    {movies.map(movie => (
      <div key={movie.id}>
        <h3>{movie.title}</h3>
        <p>{movie.genre}</p>
       <button onClick={() => addToWatchlist(movie)} disabled={watchlist.some(m => m.id === movie.id)}>{watchlist.some(m => m.id === movie.id) ? "Added to watch" : "Add to Watchlist"}</button>
      </div>
    ))}

      <h2>My Watchlist</h2>
       {watchlist.length === 0 ? (
      <p>Unwatch</p>
      ) : (
      watchlist.map(movie => (
      <div key={movie.id}>
      <h3>{movie.title}</h3>
      <p>{movie.genre}</p>
<button onClick={() => toggleWatched(movie.id)}> {movie.watched ? "Mark as unwatched" : "Mark as Watched"}</button>

    </div>
  ))
)}
</div>
);

}

export default App;