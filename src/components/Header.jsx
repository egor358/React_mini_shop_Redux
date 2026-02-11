import React from "react";

export const Header = () => {
  return (
    <div>
      <nav className="green darken-1">
        <div className="nav-wrapper">
          <a href="/" className="brand-logo">
            React Shop
          </a>

          <ul id="nav-mobile" className="right hide-on-med-and-down">
            <li>
              <a href="" target="_blank" rel="noreferrer">
                Repo
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};
