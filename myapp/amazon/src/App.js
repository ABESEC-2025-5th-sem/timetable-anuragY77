import './App.css';

// Product component defined first since it's used in Body
const Product = ({ image, title, price }) => {
  return(
    <div className="product-card">
      <img 
        className="product-image" 
        src={image}
        alt={title} 
      />
      <h4>{title}</h4>
      <h5>₹{price}</h5>
    </div>
  );
}

const Search = () => {
  return (
    <div className="search">
      <input type="text" name="searchInput" placeholder="Search products..." />
      <button type="button">Search</button>
    </div>
  );
}

const Header = () => {
  return (
    <div className="header">
      <img 
        className="header-logo" 
        src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" 
        alt="Amazon Logo" 
      />
      <h2>Amazon Webpage</h2>
      <ul className="nav-list">
        <li>Home</li>
        <li>Cart</li>
        <li>About</li>
      </ul>
    </div>
  );
}

const Body = () => {
  const products = [
    {
      id: 1,
      title: "Apple iPhone 14 Pro",
      price: "1,29,900",
      image: "https://m.media-amazon.com/images/I/61XO4bORHUL._AC_UL320_.jpg"
    },
    {
      id: 2,
      title: "Samsung 55\" Crystal 4K UHD Smart TV",
      price: "54,990",
      image: "https://m.media-amazon.com/images/I/71LJJrKbezL._AC_UL320_.jpg"
    },
    {
      id: 3,
      title: "Sony WH-1000XM4 Wireless Headphones",
      price: "24,990",
      image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_UL320_.jpg"
    },
    {
      id: 4,
      title: "MacBook Air M2 (2023)",
      price: "1,14,990",
      image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_UL320_.jpg"
    },
    {
      id: 5,
      title: "iPad Air (5th Generation)",
      price: "59,900",
      image: "https://m.media-amazon.com/images/I/71TzG7v9XLL._AC_UL320_.jpg"
    },
    {
      id: 6,
      title: "Nintendo Switch OLED Model",
      price: "31,990",
      image: "https://m.media-amazon.com/images/I/71K7Q4FpguL._AC_UL320_.jpg"
    }
  ];

  return (
    <div className="body-container">
      <Search/>
      <div className="prod-container">
        {products.map(product => (
          <Product
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

const Footer = () => {
  return (
    <div className="footer">
      <h4>Copyright @ 2024 Amazon</h4>
    </div>
  );
}

const App = () => {
  return (
    <div className="app">
      <Header />
      <Body />
      <Footer />
    </div>
  );
}

export default App;

// export default App;  // Add this line to export the App component

// // Move Product component above where it's used in Body
// const Product = () =>{
//   return(
//     <div className="product-card">
//       <img className="product-image" src="" alt="Product Image" />
//       <h4> Title </h4>
//       <h5> Price </h5>
//     </div>
//   );
// }