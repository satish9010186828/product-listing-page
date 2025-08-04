// import './index.css'

// import { IoMdSearch } from "react-icons/io";
// import { FaRegHeart } from "react-icons/fa";
// import { LuShoppingBag } from "react-icons/lu";
// import { CgProfile } from "react-icons/cg";
// import { IoLogoCodepen } from "react-icons/io";
// import { AiFillInstagram } from "react-icons/ai";
// import { FaLinkedin } from "react-icons/fa";
// import { MdCopyright } from "react-icons/md";
// import { FaApplePay } from "react-icons/fa";
// import { FaPaypal } from "react-icons/fa";
// import { FaGooglePay } from "react-icons/fa6";
// import { LiaFlagUsaSolid } from "react-icons/lia";

// import { useState,useEffect } from 'react';

// const ProductListingComponent = () => {
//     const [response, setResponse] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const getData = async () => {
//       try {
//         const response = await fetch(
//           "https://fakestoreapi.com/products"
//         );
//         if (!response.ok) throw new Error("Failed to fetch user data");
//         const data = await response.json();
//         setResponse(data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     getData();
//   }, []);

//     return (
//          <div className='cont1'>
//             <div className='cont2'>
//                 <div className="cont3">
//                 <IoLogoCodepen className="logo"  />
//                 <h1>Logo</h1>
//                 <div className="cont4">
//                      <  IoMdSearch className="icons"/>
//                      < FaRegHeart className="icons"/>
//                      < LuShoppingBag className="icons"/>
//                      < CgProfile className="icons"/>
//                 </div>
//                 </div>    
//                 <div className="cont5">
//                     <div className="cont5_5">
//                     <span>SHOP</span>
//                     <span>SKILLS</span>
//                     <span>STORIES</span>
//                     <span>ABOUT</span>
//                     <span>CONTACT US</span>
//                     </div>
//                 </div>
//             </div>
//             <hr/>
//             <div className="cont6">
//                 <h1>DISCOVER OUR PRODUCTS</h1>
//                 <p>oijlkj ijiih ijijij ijijihib b kjk hkk jk <br/> nkn iibub kojihi 9jihij kokojoj jj <br/></p>
//             </div>
//             <hr className="hrline" />
//             <div className="cont7">
//                 <div className="cont7_2">
//                 <div className="cont7_1">
//                 <span> Total ITEMS</span> // count of all the products 
//                 <span>HIIDE FILTER</span> // based on the click change HIDE FILTER to SHOW FILTER
//                 </div>  
                
//                 <button className="s1">SORT  </button>  // based on event sort high to low price and vice versa 
//                 </div>
//             </div>  
              
//             <div className="cont8">
//                 <div className="cont8_1">
                      
//                 <div className="cont9">
//                     <span>CUSTOMIZABLE</span>
//                   <hr  className="hrline2"/>
//                     <span>IDEAL FOR</span>
//                     <hr className="hrline2"/>
//                     <span>OCCASION</span> 
//                     <hr className="hrline2"/>
//                     <span>WORK</span>  
//                     <hr className="hrline2"/>   
//                     <span>FABRIC</span>
//                     <hr className="hrline2"/>
//                     <span>SEGMENT</span>
//                     <hr className="hrline2"/>
//                     <span>SUITABLE FOR</span>
//                     <hr className="hrline2"/>
//                     <span>RAW MATERIALS</span>
//                     <hr className="hrline2"/>
//                     <span>PATTERN</span>
//                     <hr className="hrline2"/>
//                 </div>
//                 <div className="cont10">
                    
//                     {response.map((each) => <div className="cont10_1"><img src = {each.image} className="images"/> <p>{each.title}</p></div>)}
//                 </div>
//                 </div>
            
//             </div>
//                 <hr className="hrline" />
//             <div className="cont12">
//                 <div className="cont12_4">
//                     <div className="cont12_4_1">
//                 <div className="cont12_1">
//               <p>BE THE FIRST TO KNOW</p>
//               <span>Sign up for updates from metta muse</span> <br/>
//               <input className = "i6" placeholder=" Enter Your Email "/>
//               <input placeholder="SUBSCRIBE" className="i2" />
//               </div>
//               <div className = "cont12_2">
//                   <span>CONTACT US <br/>
//                   + 44 221 133 5360 <br/>
//                   CustomerCare@mettamuse.com<br/>
//                   CURRENCY <br/>
//                  <img src = "https://www.clipartmax.com/png/middle/42-422426_american-flag-icon-flat.png" className = "logo10" />  USD <br/>
//                   </span>
//                   <span className="s16">
//                     Transactions will be completed in Euros and a currency referance is available on hover.
//                   </span> 
//                   </div> </div>
//               <hr />
//                   <div className="cont13">
//                     <div className="cont13_1">
//                         <span>metta muse <br/>
//                           About Us <br/>
//                           Stories <br/>
//                           Artisans <br />
//                           Boutiques <br/>
//                           Contact us <br />
//                           EU Compliances Docs  <br/>
//                         </span>
                        
//                     </div>
//                      <div className="cont13_2">
//                         <span>
//                             QUICK LINKS<br/>
//                             Orders and Shipping <br/>
//                             Join/Login as a seller <br/>
//                             Payment and Pricing <br/>
//                             Return & Refunds <br />
//                             FAQs<br />
//                             Privacy Policy <br/>
//                             Terms & Conditions <br/>
//                         </span>
//                      </div>
//                       <div className="cont13_3">
//                         <span>FOLLW US <br/>
//                         <AiFillInstagram className= "logo2" />
//                         <FaLinkedin className="logo2" />
//                         <br/>
//                         meta muse ACCEPTS <br/>
//                         <FaGooglePay className = "logo2"/>
//                          <img className = "logo2" alt = "mcard" src = "https://www.mastercard.co.in/content/dam/public/mastercardcom/in/en/logos/mc-logo-52.svg"  /> 
//                          <FaPaypal className = "logo2"/>
//                         <img className = "logo2" src = "https://www.aexp-static.com/cdaas/one/statics/axp-static-assets/1.8.0/package/dist/img/logos/dls-logo-bluebox-solid.svg"   alt  = "amex"  /> 
//                         <FaApplePay className = "logo2" />
                        
//                         </span>
//                       </div>
                     
//                       </div>  
//                       <div className="cont15">  
//                        <p className="s13">Copyright <MdCopyright className="logo7" />2023 mettamuse-All rights reserved.</p>  
//                        </div>
//               </div>
//             </div>
//          </div>
//     )
// }

// export default ProductListingComponent

// ********** second part 

// import './index.css'
// import { IoMdSearch } from "react-icons/io";
// import { FaRegHeart } from "react-icons/fa";
// import { LuShoppingBag } from "react-icons/lu";
// import { CgProfile } from "react-icons/cg";
// import { IoLogoCodepen } from "react-icons/io";
// import { AiFillInstagram } from "react-icons/ai";
// import { FaLinkedin } from "react-icons/fa";
// import { MdCopyright } from "react-icons/md";
// import { FaApplePay } from "react-icons/fa";
// import { FaPaypal } from "react-icons/fa";
// import { FaGooglePay } from "react-icons/fa6";

// import { useState, useEffect } from 'react';

// const ProductListingComponent = () => {
//     const [response, setResponse] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [showFilters, setShowFilters] = useState(false);
//     const [sortOrder, setSortOrder] = useState('default');

//     useEffect(() => {
//         const getData = async () => {
//         try {
//             const response = await fetch(
//             "https://fakestoreapi.com/products"
//             );
//             if (!response.ok) throw new Error("Failed to fetch user data");
//             const data = await response.json();
//             setResponse(data);
//         } catch (error) {
//             console.error("Error fetching data:", error);
//             setError(error.message);
//         } finally {
//             setLoading(false);
//         }
//         };
//         getData();
//     }, []);

//     const toggleFilters = () => {
//         setShowFilters(!showFilters);
//     };

//     const handleSort = () => {
//         const newOrder = sortOrder === 'lowToHigh' ? 'highToLow' : 
//                         sortOrder === 'highToLow' ? 'default' : 'lowToHigh';
//         setSortOrder(newOrder);
//     };

//     const sortedProducts = [...response].sort((a, b) => {
//         if (sortOrder === 'lowToHigh') return a.price - b.price;
//         if (sortOrder === 'highToLow') return b.price - a.price;
//         return 0;
//     });

//     if (loading) return <div className="loading">Loading products...</div>;
//     if (error) return <div className="error">Error: {error}</div>;

//     return (
//         <div className='cont1'>
//             <div className='cont2'>
//                 <div className="cont3">
//                 <IoLogoCodepen className="logo"  />
//                 <h1>Logo</h1>
//                 <div className="cont4">
//                      <IoMdSearch className="icons"/>
//                      <FaRegHeart className="icons"/>
//                      <LuShoppingBag className="icons"/>
//                      <CgProfile className="icons"/>
//                 </div>
//                 </div>    
//                 <div className="cont5">
//                     <div className="cont5_5">
//                     <span>SHOP</span>
//                     <span>SKILLS</span>
//                     <span>STORIES</span>
//                     <span>ABOUT</span>
//                     <span>CONTACT US</span>
//                     </div>
//                 </div>
//             </div>
//             <hr/>
//             <div className="cont6">
//                 <h1>DISCOVER OUR PRODUCTS</h1>
//                 <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
//             </div>
//             <hr className="hrline" />
//             <div className="cont7">
//                 <div className="cont7_2">
//                 <div className="cont7_1">
//                 <span>{response.length} ITEMS</span>
//                 <span className="s9" onClick={toggleFilters} style={{cursor: 'pointer'}}>
//                     {showFilters ? '< HIDE FILTER' : ' > SHOW FILTER'}
//                 </span>
//                 </div>  
                
//                 <button className="s1" onClick={handleSort}>
//                     SORT: {sortOrder === 'default' ? 'DEFAULT' : 
//                           sortOrder === 'lowToHigh' ? 'LOW TO HIGH' : 
//                           'HIGH TO LOW'}
//                 </button>
//                 </div>
//             </div>  
              
//             <div className="cont8">
//                 <div className="cont8_1">
//                 {showFilters && (
//                     <div className="cont9">
//                         <span>CUSTOMIZABLE</span>
//                         <hr className="hrline2"/>
//                         <span>IDEAL FOR</span>
//                         <hr className="hrline2"/>
//                         <span>OCCASION</span> 
//                         <hr className="hrline2"/>
//                         <span>WORK</span>  
//                         <hr className="hrline2"/>   
//                         <span>FABRIC</span>
//                         <hr className="hrline2"/>
//                         <span>SEGMENT</span>
//                         <hr className="hrline2"/>
//                         <span>SUITABLE FOR</span>
//                         <hr className="hrline2"/>
//                         <span>RAW MATERIALS</span>
//                         <hr className="hrline2"/>
//                         <span>PATTERN</span>
//                         <hr className="hrline2"/>
//                     </div>
//                 )}
//                 <div className="cont10">
//                     {sortedProducts.map((each) => (
//                         <div className="cont10_1" key={each.id}>
//                             <img src={each.image} className="images" alt={each.title} /> 
//                             <p>{each.title}</p>
//                             <p>${each.price}</p>
//                         </div>
//                     ))}
//                 </div>
//                 </div>
//             </div>
//             <hr className="hrline" />
//             <div className="cont12">
//                 <div className="cont12_4">
//                     <div className="cont12_4_1">
//                         <div className="cont12_1">
//                             <p>BE THE FIRST TO KNOW</p>
//                             <span>Sign up for updates from metta muse</span> <br/>
//                             <input className="i6" placeholder="Enter Your Email"/>
//                             <input placeholder="SUBSCRIBE" className="i2" />
//                         </div>
//                         <div className="cont12_2">
//                             <span>
//                                 CONTACT US <br/>
//                                 + 44 221 133 5360 <br/>
//                                 CustomerCare@mettamuse.com<br/>
//                                 CURRENCY <br/>
//                                 USD <br/>
//                             </span>
//                             <span className="s16">
//                                 Transactions will be completed in Euros and a currency reference is available on hover.
//                             </span> 
//                         </div>
//                     </div>
//                     <hr />
//                     <div className="cont13">
//                         <div className="cont13_1">
//                             <span>
//                                 metta muse <br/>
//                                 About Us <br/>
//                                 Stories <br/>
//                                 Artisans <br />
//                                 Boutiques <br/>
//                                 Contact us <br />
//                                 EU Compliances Docs  <br/>
//                             </span>
//                         </div>
//                         <div className="cont13_2">
//                             <span>
//                                 QUICK LINKS<br/>
//                                 Orders and Shipping <br/>
//                                 Join/Login as a seller <br/>
//                                 Payment and Pricing <br/>
//                                 Return & Refunds <br />
//                                 FAQs<br />
//                                 Privacy Policy <br/>
//                                 Terms & Conditions <br/>
//                             </span>
//                         </div>
//                         <div className="cont13_3">
//                             <span>
//                                 FOLLOW US <br/>
//                                 <AiFillInstagram className="logo2" />
//                                 <FaLinkedin className="logo2" />
//                                 <br/>
//                                 meta muse ACCEPTS <br/>
//                                 <FaGooglePay className="logo2"/>
//                                 <img className="logo2" alt="mcard" src="https://www.mastercard.co.in/content/dam/public/mastercardcom/in/en/logos/mc-logo-52.svg"  /> 
//                                 <FaPaypal className="logo2"/>
//                                 <img className="logo2" src="https://www.aexp-static.com/cdaas/one/statics/axp-static-assets/1.8.0/package/dist/img/logos/dls-logo-bluebox-solid.svg" alt="amex"  /> 
//                                 <FaApplePay className="logo2" />
//                             </span>
//                         </div>
//                     </div>  
//                     <div className="cont15">  
//                         <p className="s13">Copyright <MdCopyright className="logo7" />2023 mettamuse-All rights reserved.</p>  
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default ProductListingComponent

//   ***** Third Part

// import './index.css'
// import { IoMdSearch } from "react-icons/io";
// import { FaRegHeart } from "react-icons/fa";
// import { LuShoppingBag } from "react-icons/lu";
// import { CgProfile } from "react-icons/cg";
// import { IoLogoCodepen } from "react-icons/io";
// import { AiFillInstagram } from "react-icons/ai";
// import { FaLinkedin } from "react-icons/fa";
// import { MdCopyright } from "react-icons/md";
// import { FaApplePay } from "react-icons/fa";
// import { FaPaypal } from "react-icons/fa";
// import { FaGooglePay } from "react-icons/fa6";
// import { useState, useEffect } from 'react';

// const ProductListingComponent = () => {
//     const [response, setResponse] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [showFilters, setShowFilters] = useState(false);
//     const [sortOrder, setSortOrder] = useState('default');
//     const [isMenuOpen, setIsMenuOpen] = useState(false);

//     useEffect(() => {
//         const getData = async () => {
//             try {
//                 const response = await fetch("https://fakestoreapi.com/products");
//                 if (!response.ok) throw new Error("Failed to fetch user data");
//                 const data = await response.json();
//                 setResponse(data);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//                 setError(error.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         getData();
//     }, []);

//     const toggleFilters = () => {
//         setShowFilters(!showFilters);
//     };

//     const handleSort = () => {
//         const newOrder = sortOrder === 'lowToHigh' ? 'highToLow' : 
//                         sortOrder === 'highToLow' ? 'default' : 'lowToHigh';
//         setSortOrder(newOrder);
//     };

//     const toggleMenu = () => {
//         setIsMenuOpen(!isMenuOpen);
//     };

//     const sortedProducts = [...response].sort((a, b) => {
//         if (sortOrder === 'lowToHigh') return a.price - b.price;
//         if (sortOrder === 'highToLow') return b.price - a.price;
//         return 0;
//     });

//     if (loading) return <div className="loading">Loading products...</div>;
//     if (error) return <div className="error">Error: {error}</div>;

//     return (
//         <div className='cont1'>
//             <div className='cont2'>
//                 <div className="cont3">
//                     <div className="cont33">
//                      <div className="cont55">
//                     <button className="hamburger-btn" onClick={toggleMenu}>
//                         ☰ 
//                     </button>
//                     <div className="cont5_55 active">
//                         <span>SHOP</span>
//                         <span>SKILLS</span>
//                         <span>STORIES</span>
//                         <span>ABOUT</span>
//                         <span>CONTACT US</span>
//                     </div>
//                 </div>
//                     <IoLogoCodepen className="logo" />
//                     </div>
//                     <h1>Logo</h1>
//                     <div className="cont4">
//                         <IoMdSearch className="icons"/>
//                         <FaRegHeart className="icons"/>
//                         <LuShoppingBag className="icons"/>
//                         <CgProfile className="icons"/>
//                     </div>
//                 </div>    
//                 <div className="cont5">
                   
//                     <div className="cont5_5">
//                         <span>SHOP</span>
//                         <span>SKILLS</span>
//                         <span>STORIES</span>
//                         <span>ABOUT</span>
//                         <span>CONTACT US</span>
//                     </div>
//                 </div>
//             </div>
//             <hr/>
//             <div className="cont6">
//                 <h1>DISCOVER OUR PRODUCTS</h1>
//                 <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
//             </div>
//             <hr className="hrline" />
//             <div className="cont7">
//                 <div className="cont7_2">
//                     <div className="cont7_1">
//                         <span>{response.length} ITEMS</span>
//                         <span className="s9" onClick={toggleFilters} style={{cursor: 'pointer'}}>
//                             {showFilters ? '< HIDE FILTER' : ' > SHOW FILTER'}
//                         </span>
//                     </div>  
//                     <button className="s1" onClick={handleSort}>
//                         SORT: {sortOrder === 'default' ? 'DEFAULT' : 
//                               sortOrder === 'lowToLow' ? 'LOW TO HIGH' : 
//                               'HIGH TO LOW'}
//                     </button>
//                 </div>
//             </div>  
//             <div className="cont8">
//                 <div className="cont8_1">
//                     {showFilters && (
//                         <div className="cont9">
//                             <span>CUSTOMIZABLE</span>
//                             <hr className="hrline2"/>
//                             <span>IDEAL FOR</span>
//                             <hr className="hrline2"/>
//                             <span>OCCASION</span> 
//                             <hr className="hrline2"/>
//                             <span>WORK</span>  
//                             <hr className="hrline2"/>   
//                             <span>FABRIC</span>
//                             <hr className="hrline2"/>
//                             <span>SEGMENT</span>
//                             <hr className="hrline2"/>
//                             <span>SUITABLE FOR</span>
//                             <hr className="hrline2"/>
//                             <span>RAW MATERIALS</span>
//                             <hr className="hrline2"/>
//                             <span>PATTERN</span>
//                             <hr className="hrline2"/>
//                         </div>
//                     )}
//                     <div className="cont10">
//                         {sortedProducts.map((each) => (
//                             <div className="cont10_1" key={each.id}>
//                                 <img src={each.image} className="images" alt={each.title} /> 
//                                 <p>{each.title}</p>
//                                 <p>${each.price}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//             <hr className="hrline" />
//             <div className="cont12">
//                 <div className="cont12_4">
//                     <div className="cont12_4_1">
//                         <div className="cont12_1">
//                             <p>BE THE FIRST TO KNOW</p>
//                             <span>Sign up for updates from metta muse</span> <br/>
//                             <input className="i6" placeholder="Enter Your Email"/>
//                             <input placeholder="SUBSCRIBE" className="i2" />
//                         </div>
//                         <div className="cont12_2">
//                             <span>
//                                 CONTACT US <br/>
//                                 + 44 221 133 5360 <br/>
//                                 CustomerCare@mettamuse.com<br/>
//                                 CURRENCY <br/>
//                                 USD <br/>
//                             </span>
//                             <span className="s16">
//                                 Transactions will be completed in Euros and a currency reference is available on hover.
//                             </span> 
//                         </div>
//                     </div>
//                     <hr />
//                     <div className="cont13">
//                         <div className="cont13_1">
//                             <span>
//                                 metta muse <br/>
//                                 About Us <br/>
//                                 Stories <br/>
//                                 Artisans <br />
//                                 Boutiques <br/>
//                                 Contact us <br />
//                                 EU Compliances Docs  <br/>
//                             </span>
//                         </div>
//                         <div className="cont13_2">
//                             <span>
//                                 QUICK LINKS<br/>
//                                 Orders and Shipping <br/>
//                                 Join/Login as a seller <br/>
//                                 Payment and Pricing <br/>
//                                 Return & Refunds <br />
//                                 FAQs<br />
//                                 Privacy Policy <br/>
//                                 Terms & Conditions <br/>
//                             </span>
//                         </div>
//                         <div className="cont13_3">
//                             <span>
//                                 FOLLOW US <br/>
//                                 <AiFillInstagram className="logo2" />
//                                 <FaLinkedin className="logo2" />
//                                 <br/>
//                                 meta muse ACCEPTS <br/>
//                                 <FaGooglePay className="logo2"/>
//                                 <img className="logo2" alt="mcard" src="https://www.mastercard.co.in/content/dam/public/mastercardcom/in/en/logos/mc-logo-52.svg"  /> 
//                                 <FaPaypal className="logo2"/>
//                                 <img className="logo2" src="https://www.aexp-static.com/cdaas/one/statics/axp-static-assets/1.8.0/package/dist/img/logos/dls-logo-bluebox-solid.svg" alt="amex"  /> 
//                                 <FaApplePay className="logo2" />
//                             </span>
//                         </div>
//                     </div>  
//                     <div className="cont15">  
//                         <p className="s13">Copyright <MdCopyright className="logo7" />2023 mettamuse-All rights reserved.</p>
//                         <div className="mobile-payment-icons">
//                             <FaGooglePay className="logo2" />
//                             <FaApplePay className="logo2" />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default ProductListingComponent

// ******* Fourth part

import './index.css'
import { IoMdSearch } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { IoLogoCodepen } from "react-icons/io";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import { MdCopyright } from "react-icons/md";
import { FaApplePay } from "react-icons/fa";
import { FaPaypal } from "react-icons/fa";
import { FaGooglePay } from "react-icons/fa6";
import { useState, useEffect } from 'react';

const ProductListingComponent = () => {
    const [response, setResponse] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showFilters, setShowFilters] = useState(true);
    const [sortOrder, setSortOrder] = useState('default');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await fetch("https://fakestoreapi.com/products");
                if (!response.ok) throw new Error("Failed to fetch user data");
                const data = await response.json();
                setResponse(data);
            } catch (error) {
                console.error("Error fetching data:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, []);

    const toggleFilters = () => {
        setShowFilters(!showFilters);
    };

    const handleSort = () => {
        const newOrder = sortOrder === 'lowToHigh' ? 'highToLow' : 
                        sortOrder === 'highToLow' ? 'default' : 'lowToHigh';
        setSortOrder(newOrder);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const sortedProducts = [...response].sort((a, b) => {
        if (sortOrder === 'lowToHigh') return a.price - b.price;
        if (sortOrder === 'highToLow') return b.price - a.price;
        return 0;
    });

    if (loading) return <div className="loading"> <div>Loading products... </div></div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className='cont1'>
            <div className='cont2'>
                <div className="cont3">
                    <div className="cont33">
                        <div className="cont55">
                            <button className="hamburger-btn" onClick={toggleMobileMenu}>
                                ☰ 
                            </button>
                            <div className={`cont5_55 ${isMobileMenuOpen ? 'active' : ''}`}>
                                <span>SHOP</span>
                                <span>SKILLS</span>
                                <span>STORIES</span>
                                <span>ABOUT</span>
                                <span>CONTACT US</span>
                            </div>
                        </div>
                        <IoLogoCodepen className="logo" />
                    </div>
                    <h1>Logo</h1>
                    <div className="cont4">
                        <IoMdSearch className="icons"/>
                        <FaRegHeart className="icons"/>
                        <LuShoppingBag className="icons"/>
                        <CgProfile className="icons"/>
                    </div>
                </div>    
                <div className="cont5">
                    <div className="cont5_5">
                        <span>SHOP</span>
                        <span>SKILLS</span>
                        <span>STORIES</span>
                        <span>ABOUT</span>
                        <span>CONTACT US</span>
                    </div>
                </div>
            </div>
            <hr/>
            <div className="cont6">
                <h1>DISCOVER OUR PRODUCTS</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
            <hr className="hrline" />
            <div className="cont7">
                <div className="cont7_2">
                    <div className="cont7_1">
                        <span>{response.length} ITEMS</span>
                        <span className="s9" onClick={toggleFilters} style={{cursor: 'pointer'}}>
                            {showFilters ? '< HIDE FILTER' : ' > SHOW FILTER'}
                        </span>
                    </div>  
                    <button className="s1" onClick={handleSort}>
                        SORT: {sortOrder === 'default' ? 'DEFAULT' : 
                              sortOrder === 'lowToLow' ? 'LOW TO HIGH' : 
                              'HIGH TO LOW'}
                    </button>
                </div>
                <div  className="cont7_21">
                    <div className="cont7_1">
                        <span className="s11">{response.length} ITEMS</span>
                        <span className="s9" onClick={toggleFilters} style={{cursor: 'pointer'}}>
                            {showFilters ? '< HIDE FILTER' : ' > SHOW FILTER'}
                        </span>
                    </div>  
                    <button className="s1" onClick={handleSort}>
                        SORT: {sortOrder === 'default' ? 'DEFAULT' : 
                              sortOrder === 'lowToLow' ? 'LOW TO HIGH' : 
                              'HIGH TO LOW'}
                    </button>
                </div>
            </div>  
            <div className="cont8">
                <div className="cont8_1">
                    {showFilters && (
                        <div className="cont9">
                            <span>CUSTOMIZABLE</span>
                            <hr className="hrline2"/>
                            <span>IDEAL FOR</span>
                            <hr className="hrline2"/>
                            <span>OCCASION</span> 
                            <hr className="hrline2"/>
                            <span>WORK</span>  
                            <hr className="hrline2"/>   
                            <span>FABRIC</span>
                            <hr className="hrline2"/>
                            <span>SEGMENT</span>
                            <hr className="hrline2"/>
                            <span>SUITABLE FOR</span>
                            <hr className="hrline2"/>
                            <span>RAW MATERIALS</span>
                            <hr className="hrline2"/>
                            <span>PATTERN</span>
                            <hr className="hrline2"/>
                        </div>
                    )}
                    <div className="cont10">
                        {sortedProducts.map((each) => (
                            <div className="cont10_1" key={each.id}>
                                <img src={each.image} className="images" alt={each.title} /> 
                                <p>{each.title}</p>
                                <p>${each.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
           
            <div className="cont12">
                <div className="cont12_4">
                    <div className="cont12_4_1">
                        <div className="cont12_1">
                            <p>BE THE FIRST TO KNOW</p>
                            <span>Sign up for updates from metta muse</span> <br/>
                            <input className="i6" placeholder="Enter Your Email"/>
                            <input placeholder="SUBSCRIBE" className="i2" />
                        </div>
                        <div className="cont12_2">
                            <span>
                                CONTACT US <br/>
                                + 44 221 133 5360 <br/>
                                CustomerCare@mettamuse.com<br/>
                                CURRENCY <br/>
                               <img src = "https://www.clipartmax.com/png/middle/42-422426_american-flag-icon-flat.png" className = "logo10" /> USD <br/>
                            </span>
                            <span className="s16">
                                Transactions will be completed in Euros and a currency reference is available on hover.
                            </span> 
                        </div>
                    </div>
                    <hr />
                    <div className="cont13">
                        <div className="cont13_1">
                            <span>
                                metta muse <br/>
                                About Us <br/>
                                Stories <br/>
                                Artisans <br />
                                Boutiques <br/>
                                Contact us <br />
                                EU Compliances Docs  <br/>
                            </span>
                        </div>
                        <div className="cont13_2">
                            <span>
                                QUICK LINKS<br/>
                                Orders and Shipping <br/>
                                Join/Login as a seller <br/>
                                Payment and Pricing <br/>
                                Return & Refunds <br />
                                FAQs<br />
                                Privacy Policy <br/>
                                Terms & Conditions <br/>
                            </span>
                        </div>
                        <div className="cont13_3">
                            <span>
                                FOLLOW US <br/>
                                <AiFillInstagram className="logo2" />
                                <FaLinkedin className="logo2" />
                                <br/>
                                meta muse ACCEPTS <br/>
                                <FaGooglePay className="logo2"/>
                                <img className="logo2" alt="mcard" src="https://www.mastercard.co.in/content/dam/public/mastercardcom/in/en/logos/mc-logo-52.svg"  /> 
                                <FaPaypal className="logo2"/>
                                <img className="logo2" src="https://www.aexp-static.com/cdaas/one/statics/axp-static-assets/1.8.0/package/dist/img/logos/dls-logo-bluebox-solid.svg" alt="amex"  /> 
                                <FaApplePay className="logo2" />
                            </span>
                        </div>
                    </div>  
                    <div className="cont15">  
                        <p className="s13">Copyright <MdCopyright className="logo7" />2023 mettamuse-All rights reserved.</p>
                        
                    </div>
                </div>
            </div>
            {/* Rest of your component remains the same */}
            {/* ... */}
        </div>
    )
}

export default ProductListingComponent