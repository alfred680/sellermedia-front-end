import React from 'react'
import './component/Lant.css'
import Optionpage from './Optionpage'
import { Link } from 'react-router-dom';


function Landing() {
  return (
    <div>
      <section>
        <div className='top'>
        
          <div className='firswrit'>
            <h2>Shop smart. Live better</h2>
            <p><b>Click the Button. Unlock the Store</b></p>
            
           <Link to={"/optionpage"}> <button className='btn btn-success mt-4 p-2 rounded mx-5 '><b>Explore</b></button></Link>
          </div>

          <div>

            <img className='toprigh' src="https://media.istockphoto.com/id/1356390747/vector/buy-purchase-in-internet-shop-read-review-and-buying.jpg?s=612x612&w=0&k=20&c=L_MKk8DctW-yASa7yiDBndFuKkfxR5DZq369cips5Us=" alt=" no image" />



          </div>

        </div>
      </section>
      <section>
  <div className="about" style={{height:"550px"}}>
    <h2 className="text-center">Features</h2>
    <div className="row justify-content-center">
      <div className="col-md-4 col-sm-6 text-center mb-4 mt-5 ">
       
        <img
          src="https://media.istockphoto.com/id/1336444980/vector/property-insurance-people-inheritance-appraisal-estate-or-income-and-doing-tax-financial.jpg?s=612x612&w=0&k=20&c=h3DyBi-bbZ6ZN2Nw1CqJ-uwxxeTTkJoMiqG6yCWvaE4="
          alt="no image"
           style={{height:"320px"}}
          
          
        />
         <h4>ADD ITEM</h4>
      </div>

      <div className="col-md-4 col-sm-6 text-center mb-4">
       
        <img
          src="https://media.istockphoto.com/id/1330145901/vector/businessman-transfer-a-european-currency-by-mobile-phone.jpg?s=612x612&w=0&k=20&c=QFLQ5VhHYiEFVw4OZAf-c3_VHytjcP_dWbdLpy1iAuQ="
          alt="no image"
         style={{height:"320px"}}
        />
         <h4>Buy Item</h4>
      </div>

      <div className="col-md-4 col-sm-6 text-center mb-4">
        
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UsnHS4Y4zitrgHP4J2BD8zjFiFcJOKWEkA&s" // (your image)
          alt="no image"
          style={{height:"300px"}}
        />
        <h4>Review</h4>
      </div>
    </div>
  </div>
</section>



    </div>
  )
}

export default Landing