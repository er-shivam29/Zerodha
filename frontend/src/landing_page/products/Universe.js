import React from 'react'

const logoStyle = {
    height: "45px",
    maxWidth: "180px",
    objectFit: "contain"
};

function Universe() {
    return (
        <div className='container mt-5 p-5'>
            <div className='row text-center'>
                <h1 className='fs-3 mb-4'>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img
                        src='media/zerodhaFundhouse.png'
                        style={logoStyle}
                        className='mb-3'
                    />
                    <p className='text-small text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                </div>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img src='media/sensibullLogo.svg'
                        style={logoStyle}
                        className='mb-3'
                    />
                    <p className='text-small text-muted'>Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img src='media/goldenpiLogo.png' style={logoStyle}
                        className='mb-3'
                    />
                    <p className='text-small text-muted'>Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.
                    </p>
                </div>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img
                        src='media/streakLogo.png'
                        style={logoStyle}
                        className='mb-3'
                    />
                    <p className='text-small text-muted'>Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.</p>
                </div>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img src='media/smallcaseLogo.png' style={logoStyle}
                        className='mb-3' />
                    <p className='text-small text-muted'>Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs.</p>
                </div>
                <div className='col-4 px-4 py-2 mt-5'>
                    <img
                        src='media/dittoLogo.png'
                        style={logoStyle}
                        className='mb-3'
                    />
                    <p className='text-small text-muted'>Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.
                    </p>
                </div>

                <div className='col-12 mt-5 mb-5'>
                    <button className='btn btn-primary fs-5 px-5 py-2'>
                        Sign up for free
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Universe;