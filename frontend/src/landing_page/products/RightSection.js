import React from 'react'

function RightSection({ imageURL, productName, ProductDescription, learnMore }) {
    return (
        <div className='container mt-5 p-5'>
            <div className='row align-items-center'>
                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>
                    <p>{ProductDescription}</p>
                    <div>
                        <a href={learnMore}>Learn More <i className='fas fa-arrow-right' aria-hidden='true'></i></a>
                    </div>
                </div>
                <div className='col-6'>
                    <img src={imageURL} />
                </div>
            </div>
        </div>
    );
}

export default RightSection;