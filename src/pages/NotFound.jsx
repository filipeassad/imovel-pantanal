import React from 'react';
import { Link } from 'react-router-dom';
import { MapPinOff, Home, Search, Star, HelpCircle, Map } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="not-found-page">
            <div className="container">

                {/* Floating Icons Graphic */}
                <div className="not-found-graphic">
                    <div className="main-icon-box">
                        <MapPinOff size={64} className="main-icon" />
                    </div>
                    <div className="floating-badge badge-route">
                        <Map size={16} /> Route not found
                    </div>
                    <div className="floating-badge badge-question">
                        <HelpCircle size={24} color="white" />
                    </div>
                </div>

                {/* Text Area */}
                <div className="not-found-text">
                    <span className="error-badge">ERROR 404</span>
                    <h1>This house isn't on our map</h1>
                    <p>
                        The address you're looking for might have been<br />
                        removed, had its name changed, or is temporarily<br />
                        unavailable. Let's get you back home.
                    </p>
                </div>

                {/* Actions */}
                <div className="not-found-actions">
                    <Link to="/" className="btn-primary-flex">
                        <Home size={18} /> Back to Home
                    </Link>
                    <Link to="/" className="btn-outline-flex">
                        <Search size={18} /> Search Properties
                    </Link>
                </div>

                {/* Popular Destinations */}
                <div className="popular-destinations">
                    <p className="section-subtitle">POPULAR DESTINATIONS</p>
                    <div className="destinations-grid">
                        <Link to="/" className="destination-card">
                            <Home size={24} className="icon" />
                            <span>New Listings</span>
                        </Link>
                        <Link to="/" className="destination-card">
                            <Star size={24} className="icon" />
                            <span>Top Rated</span>
                        </Link>
                        <Link to="/" className="destination-card">
                            <HelpCircle size={24} className="icon" />
                            <span>Help Center</span>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
}
