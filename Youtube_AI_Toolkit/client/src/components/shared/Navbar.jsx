import React, { useState } from 'react';
import styled from 'styled-components';
import { FiMenu, FiX } from 'react-icons/fi'; // Icons for hamburger
import {Link} from "react-router-dom"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <Logo>YOU<span>-PRO</span></Logo>

      <Hamburger onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </Hamburger>

      <Menu isOpen={isOpen}>
        <Item><Link to={"/trending"}>Trending</Link></Item>
        <Item><Link to={"/generate"}>AI Generator</Link></Item>
        <Item><Link to={"/agent"}>Agent Support</Link></Item>
        <Item><Link to={"/help["}>Help</Link></Item>
      </Menu>
    </Nav>
  );
};

// 🔷 Styled Components

const Nav = styled.header`
  width: 95%;
  /* max-width: 1200px; */
  height: 64px;
  margin: 10px auto;
  padding: 0 2rem;

  background-color: #ffffff;
  color: #1a1a1a;
  border-radius: 50px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  font-size: 1.6rem;
  font-weight: 750;
  color: #111827;

  span {
    color: #6366f1; /* Indigo accent */
  }
`;

const Hamburger = styled.div`
  display: none;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Menu = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    position: absolute;
    top: 70px;
    right: 2rem;
    flex-direction: column;
    align-items: flex-start;
    background-color: #ffffff;
    padding: 1rem 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    z-index: 99;
  }
`;

const Item = styled.li`
  padding: 9px 13px;
  font-size: 1.1rem;
  font-weight: 600;
  color: black;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;

  &:hover {
    background-color: #131314;
    color: #f5f7fa;
  }
`;

export default Navbar;
