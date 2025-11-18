import React from 'react'
import './Anotherbody.css'
import { Link } from "react-router-dom";
import './Sudisu.css'
const Sudisu = () => {
  return (
<>
 <div className="contentforcategoriesforheading">
    <div className="headingpartforheading">
      <h2>Spice Verse since 2025</h2>
    </div>
    <div className="threelineelementsforparagraph">
      <div className="firstparagraphforparagraph">
<p>Sudisu Spices founded by Mr suresh Adhikari and Miss Dikshya Adhikari. Although belonging from the background of Engineering, MR suresh adhikari aligned the interest in Sales and marketing. As he once faced that Nepali spices items are not that good in taste and health. According to the data of 2023 More than 1.5crore population consumes packed spices as they have no time to make their own home so, this data shows that how much company should be carefull creating the spices items.</p>
      </div>
      <div className="secondparagraphforparagraph">
<p>The company sales officer Abishek Thapa says "Although not belonging from sales either, i am feeling happy to contribute myself distributing such a needy item to the public. " Talking about the online representation it is created by Bachleor student of Excell college of business. you can visit the website by <span className="Clicking here"><a href="https://excelcollege.edu.np" target="_blank">Clicking here</a></span></p>

      </div>
      <div className="thirdparagraphforparagraph">
        <Link to="/about" className="read-more-link">Read more</Link>
      </div>
    </div>
  </div>
</>
  )
}

export default Sudisu
