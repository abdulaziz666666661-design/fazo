import React from 'react'
import Slider from '../Components/Home/Slider'
import Marketbox from '../Components/Main/Marketbox'
import Marketslider from '../Components/Home/Marketslider'
import ProductSlider from '../Components/Home/Productslider'
import Marketboxs from '../Components/Home/Marketboxs'

const Home = () => {
  return (
    <div>
        <Slider />
        <Marketbox />
        <Marketslider />
        <ProductSlider />
        <Marketbox />
        <Marketboxs />

        
    </div>
  )
}

export default Home