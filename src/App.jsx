import { useEffect, useRef, useState } from 'react';
import './App.css'
import StarsAll from './components/StarsAll';
import useMovie from './useMovie';
import useLocalstorage from './useLocalStorge';


// const tempWatchedData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//     runtime: 148,
//     imdbRating: 8.8,
//     userRating: 10,
//   },
//   {
//     imdbID: "tt0088763",
//     Title: "Back to the Future",
//     Year: "1985",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
//     runtime: 116,
//     imdbRating: 8.5,
//     userRating: 9,
//   },
// ];

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);


const apiKey = 'bb9b2f87';

function App() {
  const [selectId , setSelectId] = useState(null);
  const {query , movies ,setQuery , error ,isLoading} = useMovie();
  function handleClose(){
    setSelectId(null); 
  }

  useEffect(function(){
    setSelectId(null)
  },[query])

  return (
    <>
      <Nav>
        <Logo/>
        <Search query={query} setQuery={setQuery}/>
        <NumResults movies={movies}/>
      </Nav>
      <Main>
        <ListBox>
          <MovieList  movies={movies}
          isLoading={isLoading}
          error={error}
          setSelectId={setSelectId} />
        </ListBox>
        <WatchedBox selectId={selectId} handleClose={handleClose}/>
      </Main>
      
    </>
  )
}


function Nav({children}){
  return(
    <>
    <nav className="nav-bar">
        {children}
      </nav>
    </>
  )
}

function Main({children}){
  
  return(
    <>
    <main className="main">
        {children}
      </main>
    </>
  )
}

function NumResults({movies}){
  
return(
    <>
    <p className="num-results">
          Found <strong>{movies.length}</strong> results
        </p>
    </>
  )
}

function Logo(){
  
  return(
    <>
    <div className="logo">
          <span role="img">🍿</span>
          <h1>usePopcorn</h1>
        </div>
    </>
  )
}

function Search({query,setQuery}){
  const inputEl = useRef(null);

  useEffect(function(){
    function callBack(e){
      if(e.code == "Enter"){
        inputEl.current.focus();
      }
    }
    document.addEventListener('keydown',callBack);

    return () => document.removeEventListener('keydown',callBack);
  },[setQuery])
  
  return(
    <>
    <input
          className="search"
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          ref={inputEl}
          />
    </>
  )
}

function Movie({movie , setSelectId}){
  return(
    <>
    <li onClick={() => setSelectId(movie?.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
    </>
  )
}

function MovieList({movies,
  isLoading,
  error,
  setSelectId,}){
  
  return(
    <>
    {isLoading && <div className="loader">Loading...</div>}

    {!isLoading && error && (
      <ViewError message={error} />
    )}

    {!isLoading && !error && (
      <ul className="list">
        {movies.map(movie => (
          <Movie key={movie?.imdbID} movie={movie} setSelectId={setSelectId} />
        ))}
      </ul>
    )}
  </>
  )
}

function ListBox({children}){
  const [isOpen1, setIsOpen1] = useState(true);
  return(
    <>
    <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen1((open) => !open)}
            >
            {isOpen1 ? "–" : "+"}
          </button>
          {isOpen1 && (
            children
          )}
        </div>
    </>
  )
}

function WatchedSummary({watched}){
  
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  
  return(
    <>
    <div className="summary">
                <h2>Movies you watched</h2>
                <div>
                  <p>
                    <span>#️⃣</span>
                    <span>{watched.length} movies</span>
                  </p>
                  <p>
                    <span>⭐️</span>
                    <span>{avgImdbRating}</span>
                  </p>
                  <p>
                    <span>🌟</span>
                    <span>{avgUserRating}</span>
                  </p>
                  <p>
                    <span>⏳</span>
                    <span>{avgRuntime} min</span>
                  </p>
                </div>
              </div>
    </>
  )
}

function WatchedList({watched , setWatched}){

  function deleteMovie(movie){
    setWatched((watched) => watched.filter(watched => watched.imdbID != movie.imdbID))
  }
  return(
    <>
    <ul className="list">
                {watched.map((movie) => (
                  <WatchedMovie key={movie.imdbID} movie={movie} deleteMovie={deleteMovie}/>
                ))}
              </ul>
    </>
  )
}

function WatchedMovie({movie , deleteMovie}){

  
  return(
    <>
    <li >
      <img src={movie.poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <p>
          <button className='btn-delete'
          onClick={() => deleteMovie(movie)}
          >x</button>
        </p>
      </div>
    </li>
    </>
  )
}

function WatchedBox({selectId , handleClose}){
  
  const [isOpen2, setIsOpen2] = useState(true);
  const [watched, setWatched] = useLocalstorage([],'watched');
  
  


  function AddMovie(movie){
    setWatched(watched => [...watched,movie])
  }
  
  return(
    <>
    <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen2((open) => !open)}
            >
            {isOpen2 ? "–" : "+"}
          </button>
          {isOpen2 && (
            <>
              {selectId? 
              <MovieDetails selectId={selectId} handleClose={handleClose} AddMovie={AddMovie} watched={watched}/>
              :
              <>
              <WatchedSummary watched={watched}/>
              <WatchedList watched={watched} setWatched={setWatched}/>
              </>
              }
            </>
          )}
        </div>
    </>
  )
}

function MovieDetails({selectId , handleClose , AddMovie , watched}){
  const [userRating, setUserRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [movie , setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const counter = useRef(0);

  
  const {Title:title , Year:year , Poster:poster , Runtime:runtime , imdbRating ,
    Plot:plot , Released:released , Actors:actors , Director:director ,
    Genre:genre , imdbID} = movie;
    
    useEffect(function(){
      if(userRating) counter.current++;
    },[userRating])

    useEffect(function(){
      document.title = `Movie | ${title}`;
      return () => document.title = 'usePopcorn'
    },[title])

    useEffect(function(){
    async function selectedMovie() {
    try {
      setIsLoading(true);
      const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${selectId}`);
      if(!res.ok) throw new Error('check your internet');
      const data = await res.json();
      setMovie(data);
      setIsLoading(false);
      
    } catch(err) {
      console.log(err.message);
    }
    }
    setUserRating(0);
    setHover(0);
    selectedMovie();
  },[selectId])


  function handleAdd(){
    const newWatched = {
      imdbID:selectId,
      title,
      year,
      poster,
      imdbRating:+imdbRating,
      runtime:+runtime.split(" ").at(0) || 0,
      userRating,
      counter
    }
    AddMovie(newWatched);
    handleClose();
  }

  const isAdded = watched.find((movie)=> movie?.imdbID === selectId)
  console.log(movie);
  
  return(
    <>
    <div className='details'>
      {isLoading ?
      <div className='loader'>
        Loading..
      </div>
      :
      <>
      <header>
      <button className='btn-back' onClick={handleClose}>
      &larr;
      </button>
      <img src={poster} alt={`Poster of ${movie} movie`} />
      <div className='details-overview'>
        <h2>{title}</h2>
        <p>{released} &bull; {runtime}</p>
        <p>{genre}</p>
        <p><span>⭐️</span>
        {imdbRating} IMDb rating
        </p>
      </div>
      </header>

      <section>
        <div className='rating'>
        {isAdded ?
        <p>this movie is added</p>
        :
        <>
          <StarsAll key={imdbID} userRating={userRating} setUserRating={setUserRating} hover={hover} setHover={setHover}/>
          <button className='btn-add'
          onClick={handleAdd}
          >+ Add to list</button>
        <p><em>{plot}</em></p>
        </>
          }
        </div>
        <p>Starring {actors}</p>
        <p>Directed by {director}</p>
      </section>
      </>
      }
    </div>
    </>
  )
}

function ViewError({message}){
  return(
    <>
    <div className='loader'>❌{message}</div>
    </>
  )
}


export default App
