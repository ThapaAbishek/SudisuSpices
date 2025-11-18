import React from 'react'
import './Body.css';
const Body = () => {

  function opentheloginpage(){
    window.location.href="/flat/index.html";
  }
  return (
    <>
      <div className="Twocontentpage">
        <div className="firstcontentpage">
          <div className="sameLineelements">
            <h1>NEPAL</h1>
            <h1 id="changingTheStyle">SPICE</h1>
          </div>

          <h1>VERSE</h1>
          <p>Access premium spices of Nepal Spice-Verse in Affordable amount.Buy The product online and get a home delivery. We are hiring pre-seller representatives and dealership.</p>

          <div className="sameLineelements">
            <button className="Bottom_no_disturbancetoothers"><span className="numberstyling">50+</span> varieties</button>
            <button className="Bottom_no_disturbancetoothers"><span className="numberstyling">15+</span> dealership</button>
          </div>
          <button id="transformthebutton"  className="Bottom_no_disturbancetoothers"><span className="numberstyling">200+</span> employees</button>
      <div className="styletheuserimage">
   <div className="buytheproductnow">
        <button>Buy the product now ➡️</button>
        </div>
        <div className="loginpage">
 <button onClick={()=>opentheloginpage()}><p>Log in</p> 
  <img src="/userimage.png" alt="" /></button>
   </div>
        </div>
      </div>
        <div className='Bodypartandslogan'>

          <div className="partofbackgroundimage">
            <p>Health and Taste should always be in the similar path.</p>
          </div>
        </div>
      </div>




    </>

  )
}

export default Body
