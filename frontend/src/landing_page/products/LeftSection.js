import React from 'react';

function LeftSection({ imageURL, productName, ProductDescription, tryDemo, learnMore, googlePlay, appStore, }) {
    return (
        <div className='container mt-5 p-5'>
            <div className='row align-items-center'>
                <div className='col-6'>
                    <img src={imageURL} />
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>
                    <p>{ProductDescription}</p>
                    <div>
                        <a href={tryDemo}>Try Demo <i className='fas fa-arrow-right' aria-hidden='true'></i></a>
                        <a href={learnMore} style={{ marginLeft: "70px" }} >Learn More <i className='fas fa-arrow-right' aria-hidden='true'></i></a>
                    </div>
                    <div className='mt-3'>
                        <a href={googlePlay}><img src='media/googlePlayBadge.svg' /></a>
                        <a href={appStore}><img src='media/appstoreBadge.svg' style={{ marginLeft: "20px" }} /></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;