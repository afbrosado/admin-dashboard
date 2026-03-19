import logoUrl from "../../assets/logo.webp";

const Header = () => {
  return (
    <div className="header d-flex align-items-center">
      <img src={logoUrl} alt="logo" width={75} height={50}/>
      <h3>Admin Dashboard</h3>
    </div>
  )
}

export default Header;