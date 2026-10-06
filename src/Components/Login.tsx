// import React from "react";
import React, { useContext } from "react";
import { useState } from "react";
import { Link, useNavigate} from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { AppContext } from "../App";

function Login() {

  const { isLogin , setIsLogin , username , setUsername } = useContext(AppContext);
  const navigate = useNavigate();
  const [inputUsername, setInputUsername] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

  if (!inputUsername || !inputPassword) {
    setErrorMessage("please enter your username or password");
    return;
  }

  if(inputUsername === "Admin"  && inputPassword === "123456") {
    setIsLogin(true);
    setUsername(inputUsername);
    localStorage.setItem("isLogin" , "true");
    localStorage.setItem("username" , inputUsername);
    setErrorMessage("");
    navigate("/");
  } else {
    setErrorMessage("Wrong username or password");
  }
};
  const handleLogout = () => {
    setIsLogin(false);
    setUsername("");
    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");
  };


  return (
    <section className="w-screen h-[440px]  md:w-full md:h-screen  lg:w-full lg:h-[599px]  bg-[#0e132c] text-white/70 ">
        <header className="flex  md:w-full md:h-[10%] md:pt-1 md:justify-center md:flex lg:w-full lg:h-[10%] lg:pt-1 lg:px-5 lg:pr-9 lg:justify-center lg:flex bg-[#141B2D]">
            <div className="flex justify-between items-center gap-4 w-full pt-1 md:gap-25 lg:gap-30">                
                <div className="flex gap-3 md:flex  md:gap-9 lg:flex lg:mt-1">
                    <Link to="/"> Home </Link>
                    <Link to="/">Movie</Link>
                    <button onClick={handleLogout} className="md:pb-4 lg:pb-4 hover:cursor-pointer hover:bg-transparent" type="button">Exit</button>
                </div>
                <div>{isLogin ? <span>{username}</span> : <button  className= " bg-[#D7293C]  px-1 md:-mt-1 rounded-sm text-white font-Inter" type="button">Username</button>}</div>
            </div>
        </header>
        <form onSubmit={handleLogin} className=" mt-20 pt-5 px-5 pb-5  md:w-[40%] md:h-[60%] md:mt-20 md:p-5 md:-m-11 lg:w-[30%] lg:h-[50%] lg:mt-25 lg:p-8  flex flex-col rounded-2xl justify-self-center items-center border-2 border-white/10 backdrop-blur-sm bg-white/10">
                <div className="flex justify-center">
                        <h3 className="font-bold text-xl">Login</h3>
                        </div>
                        <div className="pt-2 pr-14 flex justify-center items-center">
                            <h5 className="-mb-5 pr-30 font-Interbold">Username</h5>
                        </div>
                    <div className="pt-5 pr-14 pb-5">
                        <input className="border border-white/20 bg-transparent text-white px-2" type="text" value={inputUsername} onChange={(e) => setInputUsername(e.target.value)} />
                        </div>
                        <div className="pr-14 ">
                            <h5 className="-mb-5 pr-30 font-Interbold">Password</h5>
                        </div> 
                        <div className="pt-5 pr-7 flex items-center gap-2">
                        <input className="border border-white/20 bg-transparent text-white px-2 " type={showPassword ? "text" : "password"} value={inputPassword} onChange={(e) => setInputPassword(e.target.value)} />
                        <span onClick={() => setShowPassword((prev) => !prev)} className="cursor-pointer">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </span>
                    </div>

                    {errorMessage && <p className="text-red-400 text-sm pt-3">{errorMessage}</p>}

                    <div className="flex justify-center items-center pt-10 ">
                        <button onClick={() =>setIsLogin(true) } className="hover:bg-transparent cursor-pointer font-semibold bg-[#D7293C] px-6 text-white py-1 rounded-sm" type="submit">Login</button>
                </div>

        </form>

    </section>
  )
};
export default Login;
