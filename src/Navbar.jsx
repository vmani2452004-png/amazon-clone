import { useState } from "react"
import { HiOutlineShoppingCart } from "react-icons/hi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Language from "./language";

const categories = [
    "All",
    "Amazon devices",
    "alexa skills",
    "Amazon fashion",
     "Amazon fresh",
      "Amazon fresh meet",
      "Apps and games",
      "books",
      "guide",
      "Audiable audiobook",
      "baby",
      "beauty",
      "car and motorbike",
      "clothing and accessories",
      "computer and accessories",
      "collectibles",
      "deals",
      "electronics",
      "furniture",
      "gift cards",
      "home and kitchen",
      "health and personal care",
      "luxury beaty",
      "jewellery",
      "kindle store",
      "luggage and bags",
      "industrial and scintists",
      "tv shows and movies",
      "mp3 music"

]


function navbar() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    
  return (
 
  <div>
    <div id="nav">
      <div className="logo-box">
        <img src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" alt="nav" className="logo" />
        <span>.in</span>
        </div>
         <div className="location" >
          <div>
          <span className="locate">Delivering to chennai 600009</span>
          </div>
          <div className="bottom-row">
        <HiOutlineLocationMarker size={22} color="white" />
       <p className="update">Update location</p>
        </div>
        </div>
        <div className="search"> 
            <select
  className="category"
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
>
  {categories.map((cat, index) => (
    <option key={index} value={cat}>
      {cat}
    </option>
  ))}
</select>
            <input type="text" className="searchbox" placeholder="Search Amazon.in"  />
        <button id="search button"><i className="fa-solid fa-magnifying-glass"></i></button> 
        </div>
   <div className="lang">
    <Language/>
   </div>
   <div className="sign-box">
    <span className="sign">Hello,sign in</span>
    <span className="account">Account & Lists</span>
   </div>
   <div className="orders-box">
    <span className="return">Returns</span>
    <span className="order">& Orders</span>
   </div>
       <div className="cart-box">
       <HiOutlineShoppingCart size={35} color="white" />
       <span>cart</span>
      
       </div>
     
    </div>
    <div className="subnav">

  <div className="subnav-item menu">
    ☰ All
  </div>

  <div className="subnav-item">Fresh</div>
  <div className="subnav-item">MX Player</div>
  <div className="subnav-item">Sell</div>
  <div className="subnav-item">Best Sellers</div>
  <div className="subnav-item">Today's Deals</div>
  <div className="subnav-item">Mobiles</div>
   <div className="subnav-item">Today's deals</div>
    <div className="subnav-item">Customer service</div>
     <div className="subnav-item">New Releases</div>
 <div className="subnav-item">Fashion </div>
  <div className="subnav-item">Electronics</div>
   <div className="subnav-item">Amazon pay</div>
    <div className="subnav-item">Home and Kitchen</div>
     <div className="subnav-item">Computers</div>
</div>
    </div>
  )
  
}


export default navbar