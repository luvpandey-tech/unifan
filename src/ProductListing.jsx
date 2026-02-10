import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useParams, useLocation } from "react-router-dom";

import Header from "./components/Header/Header";
import BreadCrumb from "./components/BreadCrumb";
import SideFilter from "./components/SideFilter";
import Footer from "./components/Footer";

function ProductListing() {
  const { category } = useParams();
  const location = useLocation();

  // get subcategory from URL if present
  const subCategory = location.pathname.split("/")[3] || "";

  console.log("CATEGORY FROM URL:", category);
  console.log("SUB CATEGORY FROM URL:", subCategory);

  return (
    <div style={{ backgroundColor: "var(--color-white)" }}>
      <Header />

      <div className="image-heading">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h1>{category?.replaceAll("-", " ")}</h1>
              <p>
                High-efficiency products with modern design and
                advanced performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BreadCrumb />

      <Container>
        <Row>
          <Col lg={3}>
            <SideFilter
              category={category}
              subCategory={subCategory}
            />
          </Col>

          <Col lg={9}>
            <h4>Product Listing Area</h4>
            {/* Products will go here */}
          </Col>
        </Row>
      </Container>

      <Footer />
    </div>
  );
}

export default ProductListing;
