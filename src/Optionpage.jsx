import React from 'react';
import './option.css';
import { AiTwotoneFileAdd } from "react-icons/ai";
import { SlBasket } from "react-icons/sl";
import { Link } from 'react-router-dom';

function Optionpage() {
    return (
        <section>
            <div className=' container' >
                <div className='box1 text-center'>
                    <h4><b>ADD PRODUCT</b></h4>
                    <Link to={"/form"}>
                        <button className="btn btn-outline-secondary mt-5" style={{color:"black"}}>
                            <AiTwotoneFileAdd size={80} className="me-2 text-center " />
                            <b>Add Item</b>
                        </button>
                    </Link>

                </div>
                <div className='box2 text-center'>
                    <h4><b>BUY PRODUCT</b></h4>
                   <Link to={"/buyproduct"}>
                        <button className="btn btn-outline-secondary mt-5" style={{color:"black"}}>
                            <SlBasket size={80} className="me-2 text-center " />
                            <b>BUY ITEM</b>
                        </button>
                   </Link>
                </div>
            </div>
        </section>
    );
}

export default Optionpage;
