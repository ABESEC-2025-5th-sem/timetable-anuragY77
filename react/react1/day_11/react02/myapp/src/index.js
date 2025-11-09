import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Header from './Header';
import Footer from './footer'; 

// const reactElement = <h1>Hello React Learners!</h1>;
const reactElement = <div style={{height:"200px", width:"400px", backgroundColor:"lightblue"}}></div>;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>{reactElement }
  {App()}
  <App> </App>
  <App/>
  </>

  // const reactElementStyle = {
  //   height:"200px",
  //   width:"400px",
  //   backgroundColor:"lightblue",
//   <React.StrictMode>
//     <Header />
//   </React.StrictMode>
// // );
//     <App />
//     <Footer />
//   </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
