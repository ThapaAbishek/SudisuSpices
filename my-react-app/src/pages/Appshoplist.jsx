import React from 'react'
import Navigation from '../compnents/Navigation';
import Card from '../compnents/Card';
import FrontFooter from '../compnents/FrontFooter';
import Footer from '../compnents/Footer';
import './Appshoplist.css';
const Appshoplist = (props) => {
 function applythefilter() {
  alert("This function do not do anything for now");
  
}




    const stylethetwocontentelements = {
        display: "grid",
        gridTemplateColumns: '0.25fr 2fr',

    }
    return (
        <>
            <Navigation />
            <div className="allshoplistelements">
                <div id="headingpartofappshoplist">
                    <div className="main_nav_section">
                        <h1>Featured products</h1>
                        <p>you are here at the right moment, It is a buy one get one free offer time.</p>
                    </div>
                    <div className="anothernav_section">
                        <input type="text" placeholder='search items...' />
                    </div>
                </div>

                <div className="twocontentelements" style={stylethetwocontentelements}>
                    <div className="firstcontentelements">
                        <h1 className='headingforstyling'>filters</h1>
                        <div className="catagories">

                            <label htmlFor="catogoriesofproduct">Catagories</label>
                            <select name="All catagories" id="catogoriesofproduct">
                                <option value="All catagories">All catagories</option>
                                <option value="Kashmiri mirch">Kashmiri mirch</option>
                                <option value="chicken masala">chicken masala</option>
                                <option value="meat masala">meat masala</option>
                                <option value="black pepper">black pepper</option>
                                <option value="garam masala">garam masala</option>
                                <option value="Mo:Mo masala">Mo:Mo masala</option>
                                <option value="cumine jira">cumine jira</option>
                                <option value="Dhaniya ko dhulo">Dhaniya ko dhulo</option>
                                <option value="Turmeric masala">Turmeric masala</option>
                                <option value="Mix masala">Mix masala</option>
                            </select>
                        </div>
                        <div className="quantity">
                            <label htmlFor="smallproducts">Quantity</label>
                            <select name="25gram" id="smallproducts">
                                <option value="Quantity">quantity</option>
                                <option value="smallelements">25gram</option>
                                <option value="abitbigelements">50gram</option>
                                <option value="bigelements">100gram</option>
                                <option value="extrabigelements">500gram</option>
                            </select>
                        </div>
                        <div className="mostsold">
                            <label htmlFor="mostsoldproducts">Most Sold</label>
                            <select name="most sold" id="mostsoldproducts">
                                <option value="Best products">Best products</option>
                                <option value="Kashmiri mirch">Kashmiri mirch</option>
                                <option value="meat masala">meat masala</option>
                                <option value="black pepper">black pepper</option>
                                <option value="Turmeric masala">Turmeric masala</option>
                            </select>
                        </div>
                        <div className="applyfilters">
                            <button onClick={() => applythefilter()}>Apply Filter</button>
                        </div>
                    </div>
                    <div className="secondcontentelements">
                        <p>showing 14 items..</p>
                        <div className="Appshopliststyling">
                            <Card itemName="Kashmiri mirch" src="/kashmiri.jpg" alt="picture of kahmiri mirch" discountoffered={5} originalPrice={70} />
                            <Card id="sabjimasala" itemName="Sabji Masala" src="/sabji.jpg" discountoffered={25} originalPrice={70} />
                            <Card id="Meatmasala" itemName="Meat Masala" src="meat.jpg" discountoffered={10} originalPrice={70} />
                            <Card id="chillipowder" itemName="Chilli Powder" src="chilli.jpg" discountoffered={8} originalPrice={175} />
                            <Card itemName="Chat Masala" src="chat.jpg" discountoffered={12} originalPrice={95} />
                            <Card itemName="MO:MO Masala" src="momo.jpg" discountoffered={35} originalPrice={70} />
                            <Card itemName="Turmeric Powder" src="turmeric.jpg" discountoffered={14} originalPrice={125} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />
                            <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405} />

                        </div>

                    </div>
                </div>
            </div>

            <FrontFooter />
            <Footer />
        </>
    )
}

export default Appshoplist
