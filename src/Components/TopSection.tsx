import axios from "axios";
import { Search } from "lucide-react";
import React, { useState, useEffect } from "react";
import type { ChangeEvent } from "react";


interface Movie {
  id : number;
  title : string;
  poster_path : string;
}

interface SearchRes {
  results : Movie[];
}

function TopSection() {
  const [newresult, setNewResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<Movie[]>([]);

  const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
    setNewResult(e.target.value);
  };
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const responses = await axios.get<SearchRes>(`https://api.themoviedb.org/3/search/movie?query=${newresult}&api_key=${apiKey}`,
        );
        setSearchResult(responses.data.results);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [newresult]);

console.log("render", newresult);
  return (
    <section className="pt-10 pr-6.5 md:flex md:px-5 md:flex-col md:pt-4 md:px-15  lg:flex lg:px-5 lg:flex-col lg:pt-4 lg:px-15">
      {loading && <p>Loading...</p>}
      <div className="flex px-5 justify-self-center border border-3 border-white/10 backdrop-blur-sm rounded-3xl py-3  bg-[#141B2D]">
        <Search />
        <input
          onChange={handleChange}
          className="text-sm md:pl-1 md:w-[40%] font-Inter outline-none bg-transparent"
          type="text"
          placeholder="Search for Movies,Series,Anime..."
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {searchResult.map((movie) => (
          <div key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
      <div className="items-center -ml-2 md:px-10 pt-10 md:pl-2.5">
        <h1 className="font-semibold  text-[#555FE5] font-Interbold tracking-wider text-xl">
          MOVIES
        </h1>
        <h3 className="pt-3 font-extrabold text-white text-5xl font-Interbold">
          Latest Movies
        </h3>
        <p className="pt-3 pb-8  font-Inter text-white">
          Discover the Newest and Most Exciting movies, all in one place.
        </p>
      </div>
    </section>
  );
}
export default TopSection;