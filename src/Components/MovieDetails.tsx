import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface Actor {
  name:string;
}



interface MovieDetail {
  title : string;
  release_date : string;
  poster_path : string;
  credits : {
    cast : Actor[];
  };
  overview : string;

}

function MovieDetails() {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const Param = useParams();
  // console.log(Param.id);
  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const response = await axios.get<MovieDetail>(`https://api.themoviedb.org/3/movie/${Param.id}?api_key=${apiKey}&append_to_response=credits`,
        );
        setMovie(response.data);
      } catch (error) {
        console.log("Error fetching movie details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  } , [Param.id]);
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0e132c] text-white">Loading...</div>
    );
  }
  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0e132c] text-white">
        Movie not found
      </div>
    );
  }

  return (
    <section className=" bg-[#0e132c] text-white flex items-center justify-center px-8 lg:h-screen">
      <div className="flex flex-col mt-4  w-[90%] lg:gap-10  lg:flex lg:flex-row xl:mb-8.5 md:mt-10 lg:mb-48.5">
        <div>
          <img
            className="w-full lg:w-87.5 rounded-3xl"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </div>
        <div className="flex flex-col justify-center gap-5">
          <h1 className="text-5xl font-bold">{movie.title}</h1>
          <p className="text-xl text-white/60">{movie.release_date}</p>
          <div>
            <h2 className="text-xl font-bold mb-2">Cast</h2>
            <p className="text-white/70">
              {movie.credits.cast
                .slice(0, 5)
                .map((actor) => actor.name)
                .join(" , ")}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Description</h2>
            <p className="max-w-2xl leading-7 text-white/70">
              {movie.overview}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default MovieDetails;
