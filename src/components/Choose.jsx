import React from "react";
import ChooseCar from "../assets/choose-car.png";
import Choose1 from "../assets/choose-1.png";
import Choose2 from "../assets/choose-2.png";
import Choose3 from "../assets/choose-3.png";
import ChooseFeature from "./ui/ChooseFeature";
import { Link } from "react-router-dom";

const Choose = () => {
  return (
    <section id="choose">
      <div className="container">
        <div className="row">
          <figure className="choose__img__wrapper">
            <img src={ChooseCar} alt="" className="choose__img" />
          </figure>
          <div className="choose__content">
            <div className="choose__text">
              <h3 className="choose__text">Why Choose Us</h3>
              <h2 className="choose__text__title">
                Best valued deals you will ever find
              </h2>
              <p className="choose__text__para">
                Discover the best deals you'll ever find with our unbeatable
                offers. We're dedicated to providing you with the best value for
                your money, so you can enjoy top-quality services and products
                without breaking the bank. Our deals are designed to give you
                the ultimate renting experience, so don't miss out on your
                chance to save big.
              </p>
              <Link to="/models">
                <button className="choose__text__btn">Find details</button>
              </Link>
            </div>
            <div className="choose__features">
              <ChooseFeature
                image={Choose1}
                title="Select Car"
                paragraph="We offer a big range of vehicles for all your driving needs. WE have the best perfect car to meet your needs."
              />
              <ChooseFeature
                image={Choose2}
                title="Contact Operator"
                paragraph="Our knowledgeable and friendly operators are always ready to help with any questions or concerns."
              />
              <ChooseFeature
                image={Choose3}
                title="Lets Drive"
                paragraph="Whether you're hitting the open road, we've got you covered with our wide range of cars."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choose;
