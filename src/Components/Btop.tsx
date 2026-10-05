import { useEffect, useState } from "react";
import { CircleArrowUp } from "lucide-react";

function Btop() {
  const [ShowGoTop, setShowGoTop] = useState(false);
  const handleScroll = () => {
    if (window.pageYOffset > 500) {
      setShowGoTop(true);
    } else {
      setShowGoTop(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };
  if (!ShowGoTop) return null;

  return (
    <button
      className="fixed bottom-8 right-8 bg-[#554EF6] text-white p-3 rounded-full shadow-lg hover:bg-[#625cf7] transition duration-300 z-50"
      onClick={scrollToTop}
    >
      <CircleArrowUp />
    </button>
  );
}
export default Btop;
