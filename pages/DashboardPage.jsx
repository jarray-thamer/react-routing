import { useContext } from "react";

import { NameContext } from "../context/NameContext";

const DashboardPage = () => {
  const { setIsLoggedIn } = useContext(NameContext);

  return (
    <div>
      <h1>This is Dashboard</h1>
      <button onClick={() => setIsLoggedIn(false)}>Logout</button>
    </div>
  );
};

export default DashboardPage;
