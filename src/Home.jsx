import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Accordion from 'react-bootstrap/Accordion';
import Header from './components/Header/Header';
import Footer from './components/Footer';
import { useEffect, useState } from "react";
function Home() {
const [topSelling, setTopSelling] = useState([]);
const [otherProducts, setOtherProducts] = useState([]);
const IMAGE_BASE_URL = "https://hambler.in/";
const cleanDescription = (value) => {
  if (!value) return "";

  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]*>/g, "")
    .trim();
};

useEffect(() => {
  fetch("https://hambler-api.onbeta.in/v1/product/getfeaturedcategories")
    .then((res) => res.json())
    .then((data) => {
      if (Array.isArray(data?.Result)) {
        const topSelling = [];
        const otherProducts = [];

        data.Result.forEach((item) => {
          if (Number(item.Parent) === 21) {
            topSelling.push(item);
          } else {
            otherProducts.push(item);
          }
        });

        setTopSelling(topSelling);
        setOtherProducts(otherProducts);
      } else {
        setTopSelling([]);
        setOtherProducts([]);
      }
    })
    .catch((err) => console.error("API Error:", err));
}, []);


  return (
    <>
    <Header/>
    {/* Banner Starts */}
    <div className="container-wrapper">
    <div className="main-slider">

     <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  slidesPerView={1}
                  speed={1000}
                  spaceBetween={30}
                  loop={true}
                  autoplay={{ delay: 2500 }}
                  pagination={{ clickable: true }}
                  navigation={true}
                  className="swiper"
                >
                  <SwiperSlide>
                    <div className="slide-item">
              <img src="assets/images/silder/slider1.jpg" alt='slider1' className="d-none d-md-block"/>
              <img src="assets/images/silder/m-slider1.jpg" alt='slider1' className="d-block d-md-none"/>
            </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="slide-item">
              <img src="assets/images/silder/slider2.jpg" alt='slider2' className="d-none d-md-block"/>
              <img src="assets/images/silder/m-slider2.jpg" alt='slider2' className="d-block d-md-none"/>
            </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="slide-item">
              <img src="assets/images/silder/slider3.jpg" alt='slider3' className="d-none d-md-block"/>
              <img src="assets/images/silder/m-slider3.jpg" alt='slider3' className="d-block d-md-none"/>
            </div>
                  </SwiperSlide>
      </Swiper>


    </div>
    </div>
  {/* Banner End */}

{/* card Section Starts */}
<section className="ptb50 home-card-sec">
    <div className="container">
       <div className="section-title">
        <h3>Our Top Selling Fans</h3>
        <div className="section-subtitle">hawa bhi jyada, bachat bhi jyada</div>
      </div>

        <div className="row">

      {topSelling.map((item) => (
        <div className="col-lg-4 col-md-6 col-12" key={item.ID}>
          <div className="product-card product-card-2">
            <div className="product-text">
              <h4>{item.Name}</h4>

              <p>{cleanDescription(item.Description)}</p>
              {/* <p>{item.Description}</p> */}

              <a
                href={`/category/${item.CatUrl}`}
                className="btn btn-rounded"
              >
                <span className="d-md-block">
                  Explore Now
                  <i className="fa-light fa-arrow-right-long ms-2"></i>
                </span>
              </a>
            </div>

            <div className="product-img">
              <img
                src={`${IMAGE_BASE_URL}${item.ImagePath}`}
                alt={item.Name}
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
</section>
{/* card Section Ends */}


{/* Category card Section Starts */}
<section className="home-card-sec ptb50" style={{ backgroundColor: "var(--color-white)" }}>
    <div className="container">
       <div className="section-title">
        <h3>Our Other Products</h3>
      </div>
        <div className="row">
          {otherProducts.map((item) => (
        <div className="col-lg-6 col-md-6 col-12" key={item.ID}>
          <div className="product-card product-card-2">
            <div className="product-text">
              <h4>{item.Name}</h4>

              <p>{cleanDescription(item.Description)}</p>
              {/* <p>{item.Description}</p> */}

              <a
                href={`/category/${item.CatUrl}`}
                className="btn btn-rounded"
              >
                <span className="d-md-block">
                  Explore Now
                  <i className="fa-light fa-arrow-right-long ms-2"></i>
                </span>
              </a>
            </div>

            <div className="product-img">
              <img
                src={`${IMAGE_BASE_URL}${item.ImagePath}`}
                alt={item.Name}
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      ))}
        </div>
    </div>
</section>
{/* Category card Section Ends */}

{/* Why Section Starts */}

  <section className="why-sec ptb50">
    <div className="container">
      <div className="row">
        <div className="col-lg-5 col-md-12">
          <h3>Why Choose Unifan?</h3>
          <img src="assets/images/new-img/why-fan.png" alt="why-fan" className="img-fluid"/>
        </div>
        <div className="col-lg-7 col-md-12">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, vitae architecto eos officiis, consequuntur doloremque ducimus incidunt odit enim debitis esse magni. Eveniet dolor alias ea ipsam repudiandae animi quidem.</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati aspernatur optio rerum impedit. Provident illum, mollitia id officia possimus, quos enim voluptatem fugiat atque incidunt repellendus veniam laborum nulla quod.
          Quis praesentium qui quia reprehenderit tempora velit esse? Vero rem distinctio, ipsa repellendus ratione laudantium, quo omnis alias asperiores nulla quasi deserunt consequuntur molestias optio officiis, fuga inventore eligendi cupiditate!
          Repudiandae, architecto. Quas saepe magni autem unde doloremque, cumque voluptate neque nemo inventore laboriosam voluptatem vero, modi quidem placeat nulla culpa sit accusamus! Facere, illum eum ratione cumque in ut!</p>

          <div className="icon-row">
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-1.png" alt="why-icon-1"/>
            <p>2-WAY ROTATION FOR SUMMER AND WINTER</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-2.png" alt="why-icon-2"/>
            <p>POINT ANYWHERE RF REMOTE</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-3.png" alt="why-icon-3"/>
            <p>TURBO MODE</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-4.png" alt="why-icon-4"/>
            <p>BUILT IN TIMER FOR 2, 4 AND 8 HOUR</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-5.png" alt="why-icon-5"/>
            <p>100% COPPER WINDING</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-6.png" alt="why-icon-6"/>
            <p>6 SPEED AIR FLOW</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-7.png" alt="why-icon-7"/>
            <p>UNIQUE LED DISPLAY</p>
          </div>
            <div className="icon-box">
            <img src="assets/images/new-img/why-icon-8.png" alt="why-icon-8"/>
            <p>UP TO 65% ENERGY SAVING WITH BLDC MOTOR</p>
          </div>
          </div>
        </div>
      </div>
    </div>
  </section>

{/* Why Section Ends */}



{/* Call Section Ends */}
  <div className="call-sec">
    <div className="container-fluid g-0">
      <div className="row justify-content-center">
        <div className="col-lg-5 col-md-6 col-sm-10 col-11 p-0">
          <div className="call-text">
            <h3>Get 3+2 Year* <br/>
Extended Warranty</h3>
<p style={{marginRight: "20px"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt ipsam ratione magnam ad porro, doloribus obcaecati reprehenderit quod debitis totam sint, nobis omnis nesciunt tempore expedita dolor pariatur neque reiciendis.</p>

<a href=""><i className="fa-regular fa-phone-volume"></i>Let's Talk</a>
<a href="" className="whatsapp"><i className="fa-brands fa-whatsapp"></i>Whatsapp</a>
          </div>
        </div>
        <div className="col-lg-7 col-0 px-0 d-none d-lg-block">
          <img src="assets/images/new-img/call-bg.jpg" alt="call-bg"/>
        </div>
      </div>
    </div>
  </div>

{/* Call Section Ends */}


{/* Faq Section Ends */}

<section className="faq-sec ptb50" style={{backgroundColor: "var(--color-light-yellow)"}}>
    <div className="container">
      <div className="section-title">
        <h3>Frequntly Asked Questions</h3>
      </div>
      <div className="row justify-content-center">
          <div className="col-md-8 col-12">
             {/* <div className="accordion">
                <div className="accordion-item">
                  <div className="accordion-item-header">
                   Are you the best manufacturer of ceiling fans?
                  </div>
                  <div className="accordion-item-body">
                    <div className="accordion-item-body-content">
                    <p>Yes! We are the best manufacturer of ceiling fans. We are specialised in manufacturing BLDC Ceiling fans, furthermore you can find other fans like Pedestal Fans and Table Fans also.</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <div className="accordion-item-header">
                    Who makes the bldc motor in India?
                  </div>
                  <div className="accordion-item-body">
                    <div className="accordion-item-body-content">
                      <p>Brushless motor can be customised according to the customer requirement, to meet your voltage, current, speed etc, now MSES also makes the BLDC motor in India.</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <div className="accordion-item-header">
                    Are Maasolar fans made in India?
                  </div>
                  <div className="accordion-item-body">
                    <div className="accordion-item-body-content">
                      <p>Yes maasolar fan are made in India products so rest assured we will provide you with the best accommodation we have.</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <div className="accordion-item-header">
                    Is the bldc motor last lasting?
                  </div>
                  <div className="accordion-item-body">
                    <div className="accordion-item-body-content">
                      <p>If you are looking for a motor with a long life expectancy, consider A brushless motor. brushed motor life is limited by the brush type & can attain up to 1000-3000 hours on average, while brushless motor can attain ten of thousands of hours on average as there are no brushes to wear.</p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <div className="accordion-item-header">
                    Is the BLDC fan noisy?
                  </div>
                  <div className="accordion-item-body">
                    <div className="accordion-item-body-content">
                      <p>Well tuned MSES BLDC fans, apart from being the most energy efficient are also the most noiseless fan in INDIA.</p>
                    </div>
                  </div>
                </div>

              </div> */}

        <Accordion defaultActiveKey="0">
      <Accordion.Item eventKey="0">
        <Accordion.Header>
          Are you the best manufacturer of ceiling fans?
        </Accordion.Header>
        <Accordion.Body>
          <p>
            Yes! We are the best manufacturer of ceiling fans. We are specialised
            in manufacturing BLDC Ceiling fans, furthermore you can find other
            fans like Pedestal Fans and Table Fans also.
          </p>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="1">
        <Accordion.Header>
          Who makes the BLDC motor in India?
        </Accordion.Header>
        <Accordion.Body>
          <p>
            Brushless motor can be customised according to the customer
            requirement, to meet your voltage, current, speed etc. Now MSES also
            makes the BLDC motor in India.
          </p>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="2">
        <Accordion.Header>
          Are Maasolar fans made in India?
        </Accordion.Header>
        <Accordion.Body>
          <p>
            Yes, Maasolar fans are made in India products, so rest assured we
            will provide you with the best quality we have.
          </p>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="3">
        <Accordion.Header>
          Is the BLDC motor long lasting?
        </Accordion.Header>
        <Accordion.Body>
          <p>
            If you are looking for a motor with a long life expectancy, consider
            a brushless motor. Brushed motor life is limited by the brush type
            and can attain up to 1,000-3,000 hours on average, while a brushless
            motor can attain tens of thousands of hours as there are no brushes
            to wear.
          </p>
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="4">
        <Accordion.Header>
          Is the BLDC fan noisy?
        </Accordion.Header>
        <Accordion.Body>
          <p>
            Well-tuned MSES BLDC fans, apart from being the most energy efficient,
            are also among the most noiseless fans in India.
          </p>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
          </div>
      </div>
    </div>
  </section>

{/* Faq Section Ends */}


<Footer/>


    </>
  )
}

export default Home