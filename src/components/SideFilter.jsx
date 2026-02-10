import React, { useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SideFilter({ category }) {
  const navigate = useNavigate();

  const [subCategories, setSubCategories] = useState([]);
  const [colors, setColors] = useState([]);
  const [voltages, setVoltages] = useState([]);
  const [sizes, setSizes] = useState([]);

  const [selected, setSelected] = useState({
    subCategory: "",
    color: "",
    voltage: "",
    size: "",
  });

  useEffect(() => {
    if (category) {
      fetchSubCategories();
      fetchColors();
      fetchVoltages();
      fetchSizes();
    }
  }, [category]);

  const fetchSubCategories = async () => {
    const res = await axios.post(
      "https://hambler-api.onbeta.in/v1/product/getsubcategories",
      {
        SearchText: "",
        CatUrl: category,
      }
    );
    setSubCategories(res.data?.Result || []);
  };

  const fetchColors = async () => {
  try {
    const res = await axios.post(
      "https://hambler-api.onbeta.in/v1/product/getcolors",
      {
        SearchText: "",
        CatUrl: category,
      }
    );
    setColors(res.data?.Result || []);
  } catch (err) {
    console.error("Colors API Error", err);
  }
};

  const fetchVoltages = async () => {
  try {
    const res = await axios.post(
      "https://hambler-api.onbeta.in/v1/product/getvoltage",
      {
        SearchText: "",
        CatUrl: category,
      }
    );
    setVoltages(res.data?.Result || []);
  } catch (err) {
    console.error("Voltage API Error", err);
  }
};


  const fetchSizes = async () => {
  try {
    const res = await axios.post(
      "https://hambler-api.onbeta.in/v1/product/getsize",
      {
        SearchText: "",
        CatUrl: category,
      }
    );
    setSizes(res.data?.Result || []);
  } catch (err) {
    console.error("Size API Error", err);
  }
};


  const applyFilter = (key, value) => {
    const updated = { ...selected, [key]: value };
    setSelected(updated);

    navigate(
      `/products/${category}?subcategory=${updated.subCategory}&color=${updated.color}&voltage=${updated.voltage}&size=${updated.size}`
    );
  };

  const CheckboxItem = ({ label, checked, onChange }) => (
    <label style={checkboxStyle}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );

  return (
    <div className="filter-band">
      <Accordion defaultActiveKey="0" flush>

        {/* Categories */}
        <Accordion.Item eventKey="0">
          <Accordion.Header>Categories</Accordion.Header>
          <Accordion.Body>
            {subCategories.map((item) => (
              <CheckboxItem
                key={item.SubCatID}
                label={item.SubCatName}
                checked={selected.subCategory === item.SubCatUrl}
                onChange={() => applyFilter("subCategory", item.SubCatUrl)}
              />
            ))}
          </Accordion.Body>
        </Accordion.Item>

        {/* Colors */}
        <Accordion.Item eventKey="1">
          <Accordion.Header>Colors</Accordion.Header>
          <Accordion.Body>
            {colors.map((item) => (
              <CheckboxItem
                key={item.ColorID}
                label={item.ColorName}
                checked={selected.color === item.ColorUrl}
                onChange={() => applyFilter("color", item.ColorUrl)}
              />
            ))}
          </Accordion.Body>
        </Accordion.Item>

        {/* Voltage */}
        <Accordion.Item eventKey="2">
          <Accordion.Header>Input Voltage</Accordion.Header>
          <Accordion.Body>
            {voltages.map((item) => (
  <CheckboxItem
    key={item.VoltageUrl}
    label={item.Voltage}
    checked={selected.voltage === item.VoltageUrl}
    onChange={() => applyFilter("voltage", item.VoltageUrl)}
  />
))}
          </Accordion.Body>
        </Accordion.Item>

        {/* Size */}
        <Accordion.Item eventKey="3">
          <Accordion.Header>Size</Accordion.Header>
          <Accordion.Body>
           {sizes.map((item) => (
  <CheckboxItem
    key={item.SizeUrl}
    label={item.Size}
    checked={selected.size === item.SizeUrl}
    onChange={() => applyFilter("size", item.SizeUrl)}
  />
))}
          </Accordion.Body>
        </Accordion.Item>

      </Accordion>
    </div>
  );
}

const checkboxStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginBottom: "8px",
  fontSize: "14px",
  cursor: "pointer",
};

export default SideFilter;
