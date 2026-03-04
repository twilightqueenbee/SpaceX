import { useState, useEffect} from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const targetDate = new Date().getTime() + 1000 * 60 * 60 * 24;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(`T-${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="navbar">
        <div className="logo">SPACEX</div>

        <div className={`nav-links ${open ? "active" : ""}`}>
            <a href="#">VEHICLES</a>
            <a href="#">HUMAN SPACEFLIGHT</a>
            <a href="#">STARLINK</a>
            <a href="#">COMPANY</a>
            <a href="#">SHOP</a>
        </div>

        <div className="right">
            <div className="countdown">
                <span>UPCOMMING LAUNCHES</span>
                <span>{timeLeft}</span>
            </div>
            <div className="menu" onClick={() => setOpen(!open)}>☰</div>
        </div>
    </nav>
  );
}

export default Navbar;