import React from 'react';

function Brokerage() {
    return (
        <div className='container'>
            <div className='row p-5 mt-5 text-center border-top'>
                <div className='col-8 p-4'>
                    <a href='' style={{ textDecoration: "none" }}>
                        <h3 className='fs-5'>Brokerage calculator</h3>
                    </a>
                    <ul style={{ textAlign: "left", lineHeight: "2.5", fontSize: "13px" }} className='text-muted'>
                        <li>
                            Call & trade : Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.
                        </li>
                        <li>
                            Digital contract notes will be sent via e-mail
                        </li>
                        <li>
                            Physical CMR request : First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.
                        </li>
                        <li>
                            NRI brokerage charges : For a non-PIS account, 0.5% or ₹50 per executed order for equity and F&O (whichever is lower).
                        </li>
                        <li>
                            NRI brokerage charges : For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).
                        </li>
                        <li>
                            NRI brokerage charges : ₹500 + GST as yearly account maintenance charges (AMC) charges.
                        </li>
                        <li>
                            DP (Depository participant) charges : ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.
                        </li>
                    </ul>
                </div>
                <div className='col-4 p-4'>
                    <a href='' style={{ textDecoration: "none" }}>
                        <h3 className='fs-5'>List of charges</h3>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Brokerage;