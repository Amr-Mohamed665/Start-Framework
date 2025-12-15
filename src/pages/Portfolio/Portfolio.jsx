import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PortfolioCard from "../../components/PortfolioCard/PortfolioCard";

import poert1 from "../../assets/images/poert1.png";
import poert2 from "../../assets/images/poert2.png";
import poert3 from "../../assets/images/poert3.png";

import "./Portfolio.css";

export default function Portfolio() {
  const items = [
    { id: 1, image: poert1 },
    { id: 2, image: poert2 },
    { id: 3, image: poert3 },
    { id: 4, image: poert1 },
    { id: 5, image: poert2 },
    { id: 6, image: poert3 },
  ];

  const [selectedItem, setSelectedItem] = useState(null);

  function closeModal() {
    setSelectedItem(null);
  }

  function openModal(item = null) {
    setSelectedItem(item);
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="portfolio-header">
          <h2 className="text-center mb-4">Portfolio Component</h2>
        </div>

        <div className="row g-5">
          {items.map(function (item) {
            return (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <PortfolioCard carditem={item} Modal_open={openModal} />
              </div>
            );
          })}
        </div>
      </div>

      {selectedItem !== null ? (
        <div
          className="modal fade show d-flex justify-content-center align-items-center bg-dark bg-opacity-75"
          onClick={closeModal}
        >
          <div
            className="modal-dialog modal-lg "
            onClick={function (event) {
              event.stopPropagation();
            }}
          >
            <div className="modal-content ">
              <img
                src={selectedItem.image}
                className=" w-75 mx-auto d-block"
                alt="portfolio"
              />
            </div>
          </div>
        </div>
      ) : null}

      <Footer />
    </>
  );
}
