import loginImage from "../../assets/computer_charts.webp";

const LeftSection = () => {
  return (
    <div className="col-md-6 d-none d-md-flex flex-md-column justify-content-md-center left">
      <div className="text-center">
        <img src={loginImage} alt="login"/>
      </div>
      <div className="text-center mt-3">
        <h1 className="mb-0">Welcome to the</h1>
        <h1>Admin Dashboard</h1>
        <p>Manage users, subscriptions and more</p>
      </div>
    </div>
  )
};

export default LeftSection;