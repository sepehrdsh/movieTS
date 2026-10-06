import { Routes, Route } from "react-router-dom";
import Card from "./Components/Card";
import MovieDetails from"./Components/MovieDetails";
import MainLayout from "./Layouts/MainLayout";
import Login from "./Components/Login";
import { createContext, useEffect, useState } from "react";
import type { Dispatch , SetStateAction } from "react";
import Btop from "./Components/Btop";

interface AppContextType {
  isLogin : boolean;
  setIsLogin : Dispatch<SetStateAction<boolean>>;
  username : string;
  setUsername : Dispatch<SetStateAction<string>>;
  
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

function App() {

  const [isLogin , setIsLogin] = useState(false);
  const [username , setUsername] = useState("");

  useEffect(() => {
    const savedLogin = localStorage.getItem("isLogin");
    const savedUsername = localStorage.getItem("username");
    if(savedLogin === "true") {
      setIsLogin(true);
      setUsername(savedUsername || "");
    }
  },[]);

  return (

    <AppContext.Provider value={{isLogin , setIsLogin , username , setUsername}}>
      <main className="flex bg-[#0e132c] text-white/70">
        <div className="flex-col flex-5 border-l-2 border-white/10 backdrop-blur-sm bg-[#090D1A]">
        <Routes>
          <Route element={<MainLayout />}>
          <Route path="/" element={<Card />} />
          <Route path="/:genre" element={<Card />} />
          </Route>
          <Route path="/Login" element={<Login />}/>
          <Route path="/movie/:id" element={<MovieDetails />}/>
        </Routes>
        </div>
      </main>
      <Btop />
    </AppContext.Provider> 
  );
}
export default App;