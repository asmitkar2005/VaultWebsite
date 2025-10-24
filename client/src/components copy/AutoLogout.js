import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AutoLogout = ({ children, timeout = 60000 }) => {
  const navigate = useNavigate();

  useEffect(() => {
    let timer;

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // Clear session or Firebase logout here if needed
        navigate("/");
      }, timeout);
    };

    const events = ["mousemove", "keydown", "scroll", "click"];

    events.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, [navigate, timeout]);

  return <>{children}</>;
};

export default AutoLogout;
