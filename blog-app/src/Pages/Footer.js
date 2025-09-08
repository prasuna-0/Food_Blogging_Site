import React from "react";
// import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Footer() {
  return (
    <div class="card my-6" style={{width:'1340px', padding: '10px', fontSize: '14px', border: '1px solid #ccc',marginLeft:'2px',backgroundColor:'#F5E6FF'}}>
    <footer className="page-footer font-small blue pt-4">
      <div className="container-fluid text-center text-md-left">
        <div className="row">
          <div className="col-md-6 mt-md-0 mt-3">
            <h5 className="text-uppercase" style={{ textAlign: "left" }}>
              Savorly
            </h5>
            <h6 style={{ marginTop: "30px", textAlign: "justify" }}>
              From Our Kitchen to Yours
            </h6>
            <p style={{ marginTop: "20px", textAlign: "justify"}}>
              Every dish tells a story, and every recipe we share is a piece of
              our heart. Whether it's a cherished family favorite or a new twist
              on a classic, we’re here to bring warmth, flavor, and joy to your
              table. Thank you for being part of our delicious journey — may
              your days be filled with good food, happy moments, and sweet
              memories.
            </p>
          </div>

          <hr className="clearfix w-100 d-md-none pb-0" />

          <div className="col-md-3 mb-md-0 mb-3" style={{marginLeft:'200px'}} >
            <h5 className="text-uppercase" style={{ textAlign: "right" }}>
              Food And Recipes
            </h5>
            <ul className="list-unstyled" style={{ textAlign: "right" }}>
              <li>
                <a href="#!">Quick and Easy Recipes</a>
              </li>
              <li>
                <a href="#!">Pasta Recipes</a>
              </li>
              <li>
                <a href="#!">Soup Recipes</a>
              </li>
              <li>
                <a href="#!">Momo Recipes</a>
              </li>
            </ul>
          </div>
        </div>
        <div
         style={{marginTop:'100px'}}
          
        >
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i
              className="fab fa-facebook fa-lg"
              style={{ marginRight: "10px" }}
            ></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i
              className="fab fa-instagram fa-lg"
              style={{ marginRight: "10px" }}
            ></i>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-youtube fa-lg"></i>
          </a>
        </div>
      </div>

      <div className="footer-copyright text-center py-3 ">
        © 2025 Savorly. All Rights Reserved.
      </div>
    </footer>
    </div>
  );
}