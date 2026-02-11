// import React from "react";
// import Slider from "react-slick";
// const products = [
//   {
//     id: 1,
//     name: "Apple",
//     imageUrl: "/",
//   },
// ];

// const ProductSlider = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//   };

//   const slideStyle = {
//     display: flex,
//     flexDirection: "column",
//     alignItems: "center",
//     gap: "12px",
//   };
//   const titleStyle = {
//     with: "260px",
//     height: "260px",
//     objectFit: "contain",
//   };
// const img
//   return (
//     <div>
//       <div style={wrapperStyle}>
//         <Slider {...settings}>
//           {products.map((item) => (
//             <div key={item.id} style={slideStyle}>
//               <img src={item.imageUrl} alt={item.name} style={imgStyle} />
//               <h2 style={titleStyle}>{item.name}</h2>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default ProductSlider;
