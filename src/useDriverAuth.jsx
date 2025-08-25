import { useState, useEffect } from "react";

export const useDriverAuth = () => {
  const [driver, setDriver] = useState(null);

  useEffect(() => {
    const storedDriver = localStorage.getItem("driver");
    if (storedDriver) {
      setDriver(JSON.parse(storedDriver));
    }
  }, []);

  const logoutDriver = () => {
    localStorage.removeItem("driver");
    setDriver(null);
  };

  return { driver, logoutDriver };
};
