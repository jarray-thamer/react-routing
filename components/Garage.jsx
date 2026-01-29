import Car from "./Car";

const Garage = () => {
  return (
    <div>
      <h1>My Garage</h1>
      <Car brand="Toyota" year={2020} color="red" />
      <Car brand="Honda" year={2018} color="blue" />
    </div>
  );
};

export default Garage;
