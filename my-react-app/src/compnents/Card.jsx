import React from 'react';
import './Card.css';
import './App.css'
const Card = (props) => {
  let finalPrice =props.originalPrice - ((props.discountoffered / 100) * props.originalPrice);
  function itemaddedtothecartd(){
  let price=parseInt(window.prompt(`There are 10pcs in 1 bundle. how many bundle of ${props.itemName} you want?`));
if(price===null){
  alert('process cancelled')
  return;
}
  alert(`your total amount i  s Nrs ${price * finalPrice}`);
let phoneNumber = 0;
let firstAttempt = true;

do {
  if (!firstAttempt) {
    alert('Please enter a valid 10-digit number');
  }

  phoneNumber = window.prompt("Place your phone number for additional details");
  if (phoneNumber === null) {
    alert("Process cancelled.");
    break; // Exit the loop and terminate
  }

  // Remove non-digit characters
  phoneNumber = phoneNumber ? phoneNumber.replace(/\D/g, '') : "";

  firstAttempt = false;

} while (isNaN(phoneNumber) || phoneNumber.length !== 10);

if (phoneNumber.length === 10) {
  alert('Item added to the cart successfully');
}

}
  return (
    <>
    <div className="containerofwholecard">
     <div className="shopsItems">
      <img src={props.src} alt={props.alt} />
      <div className="foradditionalstyling">
        <h4>{props.itemName || "Chicken Masala"}</h4>
        <p className="description">Original spice blend, no chemicals added.</p>
      </div>
      <div className="allthebuttonelements">
        <p className="discount-text">🔥 {props.discountoffered}% discount</p>
        <p>Price: <span className="strike">Rs {props.originalPrice}</span> <span className="final-price">Rs {finalPrice.toFixed(2)}</span></p>
        <button className="stylingthebutton" onClick={()=>itemaddedtothecartd()}>Buy Now</button>
      </div>
    </div>
    </div>
    </>
   
  );
};

export default Card;
