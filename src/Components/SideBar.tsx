import { Link } from "react-router-dom";

import LogoMovie from "../assets/Images/LogoMovie.png";
import { House } from "lucide-react";
import { Film } from "lucide-react";
import { Clapperboard } from "lucide-react";
import { NotebookTabs } from "lucide-react";
import { Swords } from "lucide-react";
import { Kayak } from "lucide-react";
import { FaceGrinning } from "lucide-react";
import { Cat } from "lucide-react";
import { Drama } from "lucide-react";
import { Balloon } from "lucide-react";
import { Ghost } from "lucide-react";
import { Germ } from "lucide-react";
import { Flame } from "lucide-react";
import { Heart } from "lucide-react";
import crown from "../assets/Images/crown.png";
import { useState } from "react";
import { SquareMenu } from "lucide-react";
import { LogIn } from "lucide-react";

function SideBar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  return (
    <section className="relative lg:pl-1 lg:pr-7 md:relative md:flex md:flex-col  md:flex-1  md:bg-[#090e1a]  md:px-1">
      <div className="lg:hidden">
        <SquareMenu onClick={() => setIsNavOpen((prev) => !prev)} />
      </div>
      <div
        className={`fixed w-full bg-[#0e132c] z-50  transition-transform duration-300 md:mt-7 ${isNavOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute ml-1 top-1 z-50 bg-[#0e132c] w-64 p-5">
          <div className="md:w-50 md:pt-2 md:-ml-10 ">
            <Link onClick={() => setIsNavOpen(false)} to="/">
              <img className="md:px-1 " src={LogoMovie} alt="Logositemovie" />
            </Link>
          </div>
          <div className="-ml-6 md:-ml-10">
            <Link
              onClick={() => setIsNavOpen(false)}
              className="flex pt-5 px-5 font-inter"
              to="/"
            >
              <House className="mr-3" />
              Home
            </Link>
            <Link
              onClick={() => setIsNavOpen(false)}
              className="flex pt-5 px-5 font-Inter"
              to="/"
            >
              <Film className="mr-3" />
              Movies
            </Link>
            <Link
              onClick={() => setIsNavOpen(false)}
              className="flex pt-5 px-5 font-Inter"
              to="/"
            >
              <Clapperboard className="mr-3" />
              Series
            </Link>
            <Link
              onClick={() => setIsNavOpen(false)}
              className="flex pt-5 px-5 font-Inter"
              to="/"
            >
              <Cat className="mr-3" />
              Anime
            </Link>
            <Link
              onClick={() => setIsNavOpen(false)}
              className="flex pt-5 px-5 font-Inter"
              to="/"
            >
              <NotebookTabs className="mr-3" />
              MyList
            </Link>
          </div>

          <div className="mt-10 pt-8 -mx-5  border-t border-white/10">
            <div className="ml-5">
              <h3 className="font-Inter">Genres</h3>
            </div>
            <div className="flex flex-col ml-4.5">
              <Link to="/Action" className="flex pt-5 pb-5 font-Inter">
                <Swords className="mr-2" /> <span>Action</span>
              </Link>
              <Link to="/Adventure" className="flex pb-5 font-Inter">
                <Kayak className="mr-2" />
                Adventure
              </Link>
              <Link to="/Comedy" className="flex pb-5 font-Inter">
                <FaceGrinning className="mr-2" />
                Comedy
              </Link>
              <Link to="/Drama" className="flex pb-5 font-Inter">
                <Drama className="mr-2" />
                Drama
              </Link>
              <Link to="/Fantasy" className="flex pb-5 font-Inter">
                <Balloon className="mr-2" />
                Fantasy
              </Link>
              <Link to="/Horror" className="flex pb-5 font-Inter">
                <Ghost className="mr-2" />
                Horror
              </Link>
              <Link to="/Sci-Fi" className="flex pb-5 font-Inter">
                <Germ className="mr-2" />
                Sci-Fi
              </Link>
              <Link to="/Thriller" className="flex pb-5 font-Inter">
                <Flame className="mr-2" />
                Thriller
              </Link>
              <Link to="/Romance" className="flex pb-5 font-Inter">
                <Heart className="mr-2" />
                Romance
              </Link>
              <Link to="/Login" className="flex pb-5 font-Inter">
                <LogIn className="mr-2" />
                Login
              </Link>
            </div>
          </div>
          <div className="border-5 border-[#14164A] bg-[#14164A] md:-mx-5 md:mt-20 md:-ml-5 md:pl-1  rounded-2xl">
            <div>
              <img
                className=" w-[20%] md:w-[35%] md:-ml-2"
                src={crown}
                alt="crownicone"
              />
            </div>
            <div className=" leading-5 mb-1 ">
              <p className="font-Interbold  text-white ml-2">
                Dicvover <br /> Your Next Favorite <br /> Movie
              </p>
              <br />
              <h5 className="font-Inter text-sm ml-2 xl:text-xs">
                Explore thousends of movies and series, all in one place.
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="sticky top-0 h-screen overflow-y-auto overflow-x-hidden custom-scrollbar ">
        <div className="hidden lg:block">
          <div className="w-50 pt-2 ">
            <img className=" " src={LogoMovie} alt="Logositemovie" />
          </div>
          <div>
            <Link className="flex pt-5 px-5 font-inter" to="/">
              <House className="mr-3" />
              Home
            </Link>
            <Link to="#" className="flex pt-5 px-5 font-Inter">
              <Film className="mr-3" />
              Movies
            </Link>
            <Link to="#" className="flex pt-5 px-5 font-Inter">
              <Clapperboard className="mr-3" />
              Series
            </Link>
            <Link to="#" className="flex pt-5 px-5 font-Inter">
              <Cat className="mr-3" />
              Anime
            </Link>
            <Link to="#" className="flex pt-5 px-5 font-Inter">
              <NotebookTabs className="mr-3" />
              MyList
            </Link>
          </div>

          <div className="mt-10 pt-8 ml-5  border-t border-white/10">
            <div>
              <h3 className="font-Inter">Genres</h3>
            </div>
            <div className="flex flex-col">
              <Link to="/Action" className="flex pt-5 pb-5 font-Inter">
                <Swords className="mr-2" /> <span>Action</span>
              </Link>
              <Link to="/Adventure" className="flex pb-5 font-Inter">
                <Kayak className="mr-2" />
                Adventure
              </Link>
              <Link to="/Comedy" className="flex pb-5 font-Inter">
                <FaceGrinning className="mr-2" />
                Comedy
              </Link>
              <Link to="/Drama" className="flex pb-5 font-Inter">
                <Drama className="mr-2" />
                Drama
              </Link>
              <Link to="/Fantasy" className="flex pb-5 font-Inter">
                <Balloon className="mr-2" />
                Fantasy
              </Link>
              <Link to="/Horror" className="flex pb-5 font-Inter">
                <Ghost className="mr-2" />
                Horror
              </Link>
              <Link to="/Sci-Fi" className="flex pb-5 font-Inter">
                <Germ className="mr-2" />
                Sci-Fi
              </Link>
              <Link to="/Thriller" className="flex pb-5 font-Inter">
                <Flame className="mr-2" />
                Thriller
              </Link>
              <Link to="/Romance" className="flex pb-5 font-Inter">
                <Heart className="mr-2" />
                Romance
              </Link>
              <Link to="/Login" className="flex pb-5 font-Inter">
                <LogIn className="mr-3" />
                Login
              </Link>
            </div>
          </div>
          <div className=" border-5 border-[#14164A] bg-[#14164A]  mt-15 mb-10 mx-5 mr-1  rounded-2xl">
            <div>
              <div>
                <img className="w-[35%] -ml-2" src={crown} alt="crownicone" />
              </div>
              <div className=" leading-5 mb-1 ">
                <p className="font-Interbold  text-white ml-2">
                  Dicvover <br /> Your Next Favorite <br /> Movie
                </p>
                <br />
                <h5 className="font-Inter text-sm ml-2 xl:text-xs">
                  Explore thousends of movies and series, all in one place.
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default SideBar;
