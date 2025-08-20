import { createContext, useState, useEffect } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [username, setUsername] = useState("");

  // Initialize username from localStorage on mount
  useEffect(() => {
    const savedUsername = localStorage.getItem("username");
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  function login(user) {
    setUsername(user);
    localStorage.setItem("username", user);
  }

  function logout() {
    setUsername("");
    localStorage.removeItem("username");
  }

  return (
    <StudentContext.Provider value={{ username, login, logout }}>
      {children}
    </StudentContext.Provider>
  );
};
