import React from 'react';
import './LandingPage.css';

function LandingPage() {
    return (
        <div className="landing-page">
            <div className="overlay">
                <h1>Welcome To GiftLink</h1>
                <p className="tagline">Connect, Share, and Cherish - Your Marketplace for Pre-Loved Treasures</p>
                <a href="/app" className="btn btn-primary btn-lg">Get Started</a>
            </div>
        </div>
    );
}

export default LandingPage;
