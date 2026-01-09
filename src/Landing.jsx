import React from "react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="page">
      {/* INTERNAL CSS */}
      <style>{`
        .page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
          color: white;
        }

        .hero {
          min-height: 90vh;
          display: flex;
          align-items: center;
        }

        .hero-container {
          width: 90%;
          max-width: 1200px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .hero-text {
          max-width: 520px;
        }

        .hero-text h1 {
          font-size: 3rem;
          font-weight: 700;
        }

        .hero-text p {
          font-size: 1.2rem;
          margin: 20px 0;
          color: #ddd;
        }

        .hero-btn {
          background: #28a745;
          color: white;
          border: none;
          padding: 12px 32px;
          font-size: 1.1rem;
          border-radius: 30px;
          cursor: pointer;
          transition: 0.3s;
        }

        .hero-btn:hover {
          background: #1e7e34;
          transform: scale(1.05);
        }

        .hero-img img {
          width: 450px;
          max-width: 100%;
          border-radius: 20px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.4);
          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }

        /* FEATURES */

        .features {
          padding: 80px 20px 120px;
          text-align: center;
        }

        .features h2 {
          font-size: 2.5rem;
          margin-bottom: 50px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
          max-width: 1100px;
          margin: auto;
        }

        .feature-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(8px);
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          transition: 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.5);
        }

        .feature-card img {
          height: 220px;
          width: 100%;
          object-fit: cover;
          border-radius: 15px;
        }

        .feature-card h4 {
          margin-top: 15px;
          font-size: 1.4rem;
        }

        .feature-card p {
          color: #ddd;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <h1>Shop Smart. Live Better.</h1>
            <p>Click the button and unlock a smarter shopping experience.</p>

            <Link to="/optionpage">
              <button className="hero-btn">Explore Store</button>
            </Link>
          </div>

          <div className="hero-img">
            <img
              src="https://shooga.ca/wp-content/uploads/2024/10/3-685x446.jpg"
              alt="shopping"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Our Features</h2>

        <div className="features-grid">
          <div className="feature-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5bjEW4PsS9_ns7ZY-swdZhiv7tRJ4SwMe4rWNRVFnag&s" />
            <h4>Add Items</h4>
            <p>Upload and manage products easily.</p>
          </div>

          <div className="feature-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvf42dkMpP1yJwM-1s_DCvVTGPgHY_rSNIrQ&s" />
            <h4>Buy Products</h4>
            <p>Fast and secure checkout.</p>
          </div>

          <div className="feature-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UsnHS4Y4zitrgHP4J2BD8zjFiFcJOKWEkA&s" />
            <h4>Reviews</h4>
            <p>Read and write product reviews.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
