import { ArrowBigRightDash } from "lucide-react";
import { useEffect , useState  } from "react";
import { useParams , NavLink  } from "react-router-dom";
import axios from 'axios';

interface Movie {
  id: number;
  title: string;
  poster_path : string;
  vote_average : number;
  release_date : string;
  genre_ids: number[];
}

interface MovieResponse {
  results: Movie[];
}

const genres = {
    Action : 28,
    Adventure:12,
    Comedy:35,
    Drama:18,
    Horror:27,
    Romance:10749,
    Fantasy:14,
    "Sci-Fi": 878,
    Thriller: 53
  }

  
function Card() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const { genre } = useParams();

useEffect(() => {
    const fetchMovies = async () => {
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const pages = [1,2,3];
        const responses = await Promise.all(
        pages.map((page) =>
        axios.get<MovieResponse>(`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&primary_release_date.gte=2026-01-01&primary_release_date.lte=2026-12-31&page=${page}`)
      )
    );
console.log(responses);
      const allMovies = responses.flatMap((response) => response.data.results);
        setMovies(allMovies);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [genre]);


  if (loading) {return <div>Loading...</div>;}



  return (
    <section className="grid grid-cols-1 px-2  pr-8 gap-y-6  md:gap-8 lg:gap-8 md:px-5 lg:px-5 text-white md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 xl:gap-5 xl:px-15 xl:h-[45%]">
      {movies
      .filter((movie) =>{
        if(!genre) return true;
        console.log(movies);
        const genreId = genres[genre as keyof typeof genres]
        const movieGenre = movie.genre_ids.includes(genreId)
        return movieGenre;
        
      }).map((movie) => (
        <div className="rounded-2xl border-2 border-white/10 backdrop-blur-sm bg-white/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 " key={movie.id}>
          <div className="overflow-hidden">
            <img className=" aspect-6/7 rounded-t-2xl " src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="movie-poster" />
            </div>
          <div className="flex flex-col bg-linear-to-t from-transparent to-[#111a38] pt-3 pl-2">
            <div className="flex flex-1"><h3 className="flex-1 pl-0.5 font-semibold leading-6 line-clamp-1 md:text-md">{movie.title}</h3></div>
              <div className="flex items-center gap-0.5 mt-1"> 
               <span className="flex">⭐</span>
               <div className="text-sm md:text-xl text-yellow-400"><span>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</span></div>
               <span className="text-sm -ml-0.5 text-white/60 md:text-xl"> /10 </span>
              </div>
            <div className="text-xl pl-1 mt-1 text-white/60 md:text-md"><span>{movie.release_date.split("-")[0]}</span></div>
          </div>
            <div className="flex justify-center">
              <NavLink to={`/movie/${movie.id}`} className="mb-7 md:flex md:items-center md:justify-center md:text-xs mt-5   rounded-xl bg-[#554EF6]  py-2 font-Inter transition duration-300 hover:bg-[#625cf7] hover:shadow-[0_0_15px_rgba(85,78,246,0.35)]  truncate ">
              <span className="px-10 flex place-content-center items-center ">View Movie <ArrowBigRightDash className=" pl-1" /></span></NavLink>
            </div>
        </div>
      ))}
    </section>
  );
}
export default Card;