import React from "react";
import { useParams } from "react-router-dom";

const GreetingPage = () => {
  const { name, age } = useParams();

  return (
    <div>
      Hello {name} - {age}
    </div>
  );
};

export default GreetingPage;
