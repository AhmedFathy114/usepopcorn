import { useState , useEffect } from "react";
const apiKey = 'bb9b2f87';

function useMovie(){
    const [isLoading , setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    
        useEffect(function (){
          const controller = new AbortController()
          async function getMovies () {
            try {
              setMovies([]);
              setError('')
              setIsLoading(true);
              const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`,{signal:controller.signal});
              if(!res.ok) throw new Error('check your internet');
              const data = await res.json();
              if (data.Response === "False")
              throw new Error("No movie found");
              setMovies(data.Search);
            } catch (error) {
              if(error.name !== 'AbortError'){
                setError(error.message);
              }
            } finally{
              setIsLoading(false);
            }
          }
          
          if(!query?.length){
            setMovies([]);
            setError("");
            return;
          }
          getMovies();
    
          return () => controller.abort()
        },[query])

        return {query , movies , isLoading , error , setQuery , setMovies}
}

export default useMovie;
