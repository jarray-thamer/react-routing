import { createContext, useState } from "react";

export const NameContext = createContext();

export default function UserNameContext({ children }) {
  const [name, setName] = useState("Ahmed");
  const [age, setAge] = useState(20);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  function somme(a, b) {
    console.log(a + b);
  }
  return (
    <NameContext.Provider
      value={{ name, setName, age, somme, isLoggedIn, setIsLoggedIn }}
    >
      {children}
    </NameContext.Provider>
  );
}
