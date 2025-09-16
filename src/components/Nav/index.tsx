import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from 'react';
import Button from "../Button";
import { logout } from "../../services/userService";


const Nav: React.FC = () => {
  
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(localStorage.getItem("token")));
  const [status, setStatus] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const handleBack = () => {
      if (location.pathname.includes("/auth/login")) {
        setStatus("login");
      } else if (location.pathname.includes("/auth/signup")) {
        setStatus("signup");
      } else {
        setStatus("");
      }
    };
    setIsAuthenticated(Boolean(localStorage.getItem("token")));
    window.addEventListener("popstate", handleBack);

    handleBack();

    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, [location, setStatus]);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container-fluid px-4">

        <Link className="navbar-brand" to="/">Google Form</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-5 d-flex justify-content-justify mx-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                {isAuthenticated && 
                <li className="nav-item">
                  <Link className="nav-link" to="/google-form">Create Form</Link>
                </li>
                }
            </ul>

            <div className="d-flex gap-4">
                {isAuthenticated ? (
                <>
                  <Button className="btn btn-danger" onClick={()=>{logout(); navigate("/")}}>Logout</Button>
                </>
                ) : (
                <>{(status === '' || !(status === "login" || status === "signup")) && 
                  ( 
                    <>
                      <Link to="/auth/login">
                        <Button
                          className="btn btn-primary"
                          onClick={() => setStatus("login")}
                        >
                          Login
                        </Button>
                      </Link>
                      <Link to="/auth/signup">
                        <Button
                          className="btn btn-success"
                          onClick={() => setStatus("signup")}
                        >
                          Signup
                        </Button>
                      </Link>
                    </> 
                  )
                  }
                </>
                )}
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
