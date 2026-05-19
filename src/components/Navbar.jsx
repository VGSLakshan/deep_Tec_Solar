import React from "react";
import logo from "../images/DEEP TEC LOGO-14.png";

export default function Navbar() {
  return (
    <nav className="navbar navbar6">
      <div className="navbar-inner">
        <a className="logo" href="/">
          <img src={logo} alt="Deep Tec Solar" />
        </a>

        <div className="search">
          <input type="search" placeholder="Search..." aria-label="Search" />
        </div>

        <div className="actions">
          <button className="logon-btn">Login</button>
        </div>
      </div>
    </nav>
  );
}
