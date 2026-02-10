import React, { useEffect, useState } from "react";
import { Menubar } from "primereact/menubar";
import { Sidebar } from "primereact/sidebar";
import { PanelMenu } from "primereact/panelmenu";
import { InputText } from "primereact/inputtext";
import { Badge } from "primereact/badge";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import Container from "react-bootstrap/Container";
import { useNavigate } from "react-router-dom";
import "./Header.css";
export default function Header() {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const navigate = useNavigate();

  /* ================= MENU DATA ================= */

  useEffect(() => {
     fetch("https://hambler-api.onbeta.in/v1/product/getmenucategories")
       .then((res) => res.json())
       .then((res) => {
         if (!Array.isArray(res?.Result)) {
           console.error("Invalid menu API format", res);
           return;
         }
 
         const primeMenu = buildPrimeMenu(res.Result, navigate);
         setMenuItems(primeMenu);
       })
       .catch((err) => console.error("Menu API Error:", err));
   }, [navigate]);

const endContent = (
    <div className="header-right">
      <div className="search-box">
        <i className="fa-solid fa-magnifying-glass" />
        <InputText placeholder="Search for products" />
      </div>

      <i className="fa-regular fa-heart header-icon" />

      <span className="cart-icon">
        <i className="fa-solid fa-cart-shopping" />
        <Badge value="77" />
      </span>

      <Avatar icon="fa-solid fa-user" shape="circle" />
    </div>
  );

return (
    <>
      {/* ================= DESKTOP HEADER ================= */}
      <header className="header desktop-only">
        <Container fluid className="header-inner">
          <img src="/assets/images/logo.png" alt="UNIFAN" className="logo" />

          <Menubar model={menuItems} end={endContent} className="desktop-menubar"/>
        </Container>
      </header>

      {/* ================= MOBILE HEADER ================= */}
      <header className="header mobile-only">
        <Container fluid>
          <div className="mobile-top">
            <Button
              className="p-button-text"
              onClick={() => setMobileMenuVisible(true)}
            >
              <i className="fa-solid fa-bars" />
            </Button>

            <img src="/assets/images/logo.png" alt="UNIFAN" className="logo" />

            <div>
              <i className="fa-regular fa-heart header-icon" />

      <span className="cart-icon">
        <i className="fa-solid fa-cart-shopping" />
        <Badge value="77" />
      </span>

      <Avatar icon="fa-solid fa-user" shape="circle" />
            </div>
          </div>

          <div className="mobile-search-bar">
            <InputText placeholder="Search for products" />
          </div>
        </Container>
      </header>

      {/* ================= MOBILE SIDEBAR ================= */}
      <Sidebar
        visible={mobileMenuVisible}
        onHide={() => setMobileMenuVisible(false)}
        position="left"
        className="mobile-sidebar"
        showCloseIcon
      >

        <PanelMenu model={menuItems} accordion />
      </Sidebar>
    </>
  );
}

function buildPrimeMenu(list, navigate) {
  return list.map((item) => {
    const menuItem = {
      label: item.Name,
    };

    if (item.Url && item.Url.trim() !== "") {
      menuItem.command = () => navigate(item.Url);
    }

    if (Array.isArray(item.ChildMenu) && item.ChildMenu.length > 0) {
      menuItem.items = buildPrimeMenu(item.ChildMenu, navigate);
    }

    return menuItem;
  });
}