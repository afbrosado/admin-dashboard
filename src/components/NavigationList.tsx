import {useNavigate} from "react-router-dom";

type NavigationListProps = {
  className?: string,
  onNavigate?: (to: string) => void;
  md?: boolean;
  offcanvas?: boolean;
};

const TABS = [
  {id: 0, name: "Dashboard", href: "/dashboard"},
  {id: 1, name: "Users", href: "/users"},
  {id: 2, name: "Subscriptions", href: "/subscriptions"},
  {id: 3, name: "Tickets", href: "/tickets"},
  {id: 4, name: "Settings", href: "/settings"},
]

const NavigationList = ({className, onNavigate, md, offcanvas}: NavigationListProps) => {

  const navigate = useNavigate();

  const handleLogoutClick = () => {
    navigate("/")
  }

  return (
    <ul className={className}>
      {TABS.map((tab) => (
        <li
          key={tab.id}
          onClick={() => onNavigate?.(tab.href)}
          className={window.location.pathname.includes(tab.href) ? "active" : "" + (offcanvas ? " offcanvas-tab-item" : "tab-item")}
        >
          {tab.name}
        </li>
      ))}
      {!md && <li className="offcanvas-tab-item" onClick={handleLogoutClick}>Logout</li>}
    </ul>
  )
}

export default NavigationList;