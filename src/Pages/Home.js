import React from "react"
import { Carousel } from "react-bootstrap"
import pic1 from '../assests/1.jpg'
import pic2 from '../assests/p1.jpg'
import pic3 from '../assests/h1.jpg'
function Home(){
    return(
        <>
          <Carousel>
      <Carousel.Item>
        <img src={pic1} alt="First slide" />
        <Carousel.Caption>
          <h3>E-commerce website</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={pic2}  alt="Second slide" />
        <Carousel.Caption>
          <h3>IPhone</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={pic3}  alt="Third slide" />
        <Carousel.Caption>
          <h3>Head Phone</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

        </>
    )
}
export default Home