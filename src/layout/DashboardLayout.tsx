import React, {useState} from "react";
import {Offcanvas} from 'react-bootstrap';
import {useNavigate} from "react-router-dom";
import Button from "../components/Button.tsx";
import NavigationList from "../components/NavigationList.tsx";
import logoUrl from "../assets/logo.webp";
import OffcanvasFooter from "../components/OffcanvasFooter.tsx";

type DashboardLayoutProps = {
  children: React.ReactNode
}

const DashboardLayout = ({children}: DashboardLayoutProps) => {
  const [show, setShow] = useState(false);
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleNavigate = (to: string) => {
    if (show) {
      setPendingRoute(to);
      setShow(false);
      return;
    }

    navigate(to);
  };

  const handleExited = () => {
    if (pendingRoute) {
      navigate(pendingRoute);
      setPendingRoute(null);
    }
  };

  return (
    <nav>
      <div className="d-flex justify-content-between align-items-center p-1 dashboard-layout">
        <img src={logoUrl} width={50} height={35} alt="logo"/>
        <NavigationList className="d-none d-md-flex w-100 mb-md-0 navigation-list justify-content-evenly align-items-center" onNavigate={handleNavigate} md/>
        <Button className="toggle-btn" type="button" onClick={() => setShow(true)}>
          <i className="bi bi-list"></i>
        </Button>
      {/*  <ThemeSwitch className="d-none d-md-block"/>*/}
        <Offcanvas
          className="sidebar"
          show={show}
          placement="end"
          onHide={() => setShow(false)}
          onExited={handleExited}
        >
          <Offcanvas.Header className="header">
            <Offcanvas.Title>
              <h3>Admin Dashboard</h3>
              </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="body d-flex flex-column justify-content-between">
            <NavigationList className="navigation-list offcanvas-navigation-list" onNavigate={handleNavigate} offcanvas/>
            <OffcanvasFooter/>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
      {children}
    </nav>
  )
}

export default DashboardLayout