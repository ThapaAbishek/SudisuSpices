import Navigation from "./compnents/Navigation.jsx";
import Footer from "./compnents/Footer.jsx";
import Card from "./compnents/Card.jsx";
import Body from "./compnents/Body.jsx";
import Anotherbody from "./compnents/Anotherbody.jsx";
import FrontFooter from "./compnents/FrontFooter.jsx";
import Sudisu from './compnents/Sudisu.jsx'
import './compnents/App.css';
import Fontimage from './compnents/Fontimage.jsx'
import { Link } from "react-router-dom";
function App() {


  const stylingthewholecardpage={
 backgroundColor:'rgba(42, 28, 28, 0.02)',
  }
const styles={
  display:"grid",
  gridTemplateColumns: '1fr 1fr 1fr 1fr',

}

const stylingthelist={
   color:'black',
   fontSize:28,

  
}
const headingandsidebar={
  display:"flex",
  justifyContent:"space-around",
  gap:655,
  alignItems:"center",
  margin:"auto",
 backgroundColor:"rgba(0, 0, 0, 0.14)",
}
return(
  <>
<Navigation/>
<Body />
<Sudisu />
<Fontimage />
<Anotherbody />

<div className="carsItems" style={stylingthewholecardpage}>
  <div className="headingandsidebarsection" style={headingandsidebar}>
<h4 style={stylingthelist}>Featured products </h4>
<p style={{fontSize:'21px',color:'blue'}}> <Link to="/shoplist">View All</Link> </p>
  </div>
  <div className="carsItems" style={styles}>
<Card itemName="Kashmiri mirch" src="/kashmiri.jpg" alt="picture of kahmiri mirch" discountoffered={5} originalPrice={70}/>
  <Card itemName="Sabji Masala" src="/sabji.jpg" discountoffered={25} originalPrice={70}/>
  <Card itemName="Meat Masala" src="meat.jpg" discountoffered={10} originalPrice={70}/>
  <Card itemName="Chilli Powder" src="chilli.jpg" discountoffered={8} originalPrice={175}/>
  <Card itemName="Chat Masala" src="chat.jpg" discountoffered={12} originalPrice={95}/>
  <Card itemName="MO:MO Masala" src="momo.jpg" discountoffered={35} originalPrice={70}/>
  <Card itemName="Turmeric Powder" src="turmeric.jpg" discountoffered={14} originalPrice={125}/>
  <Card itemName="Cumine Jira" src="cumine.jpg" discountoffered={17} originalPrice={405}/>
  </div>

</div>
<FrontFooter />
<Footer />


  </>


);

}
export default App

