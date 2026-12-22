
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header() {
    const location = useLocation();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [loaderVisible, setLoaderVisible] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // SEARCH FUNCTION
    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchTerm.trim();

        if (!query) return;

        navigate(`/search?q=${encodeURIComponent(query)}`);
        setSearchTerm("");
        closeMenu();
    };

    // PAGE LOADER
    useEffect(() => {
        setLoaderVisible(true);

        const timer = setTimeout(() => {
            setLoaderVisible(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    // HEADER SCROLL EFFECT
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // RUBIK'S CUBE LOADER
    const cubeFaces = [
        {
            name: "front",
            colors: [
                "blue", "red", "white",
                "yellow", "green", "blue",
                "red", "white", "yellow"
            ]
        },
        {
            name: "back",
            colors: [
                "green", "yellow", "red",
                "blue", "white", "green",
                "yellow", "red", "blue"
            ]
        },
        {
            name: "right",
            colors: [
                "yellow", "green", "white",
                "red", "blue", "yellow",
                "green", "white", "red"
            ]
        },
        {
            name: "left",
            colors: [
                "red", "blue", "green",
                "white", "yellow", "red",
                "blue", "green", "white"
            ]
        },
        {
            name: "top",
            colors: [
                "yellow", "green", "yellow",
                "green", "yellow", "green",
                "yellow", "green", "yellow"
            ]
        },
        {
            name: "bottom",
            colors: [
                "white", "red", "blue",
                "green", "yellow", "white",
                "red", "blue", "green"
            ]
        }
    ];

    const renderCubeFace = (face) => (
        <div
            className={`cube-face face-${face.name}`}
            key={face.name}
        >
            {face.colors.map((color, index) => (
                <span
                    key={index}
                    className={`cube-tile tile-${color}`}
                />
            ))}
        </div>
    );

    // CLOSE MENU WHEN ROUTE CHANGES
    useEffect(() => {
        setMenuOpen(false);
        setActiveDropdown(null);
    }, [location.pathname]);

    // LOCK BODY SCROLL WHEN MOBILE MENU IS OPEN
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // CLOSE MENU WITH ESCAPE KEY
    // CLOSE MENU WHEN ESCAPE KEY IS PRESSED
useEffect(() => {
    const handleEscape = (event) => {
        if (event.key === "Escape") {
            setMenuOpen(false);
            setActiveDropdown(null);
        }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
        window.removeEventListener("keydown", handleEscape);
    };
}, []);


// SCROLL TO TOP WHEN LOADING FINISHES
useEffect(() => {
    if (!loaderVisible) {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }
}, [loaderVisible]);


    // MOBILE MENU FUNCTIONS
    const toggleMenu = () => {
        setMenuOpen((prev) => !prev);
        setActiveDropdown(null);
    };

    const toggleDropdown = (name) => {
        setActiveDropdown((prev) =>
            prev === name ? null : name
        );
    };

    const closeMenu = () => {
        setMenuOpen(false);
        setActiveDropdown(null);
    };

    return (
        <>
            {/* SITE LOADER */}
            {loaderVisible && (
                <div id="site-loader">
                    <div className="loader-content">

                        <div className="cube-loader-stage">
                            <div className="rubik-loader">
                                {cubeFaces.map(renderCubeFace)}
                            </div>
                        </div>

                        <h2 className="loader-text">
                            Loading...
                        </h2>

                        <div className="loader-logo">
                            <img
                                src="/Assets/images/logo/MACHICA-GROUP_LOGO.png"
                                alt="Machica Group"
                            />
                        </div>

                    </div>
                </div>
            )}

            {/* HEADER */}
            <header className={`header ${scrolled ? "header-scrolled" : ""}`}>

                {/* TOP UTILITY BAR */}
                <div className="utility-bar">
                    <div className="utility-inner">

                        <div className="utility-left">
                            <span className="utility-intro">
                                Our service, your solution
                            </span>
                        </div>

                        {/* SEARCH BAR */}
                        <div className="utility-right">
                            <form
                                className="header-search"
                                onSubmit={handleSearch}
                            >
                                <input
                                    type="search"
                                    placeholder="Search"
                                    aria-label="Search website"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                />

                                <button
                                    type="submit"
                                    aria-label="Search"
                                >
                                    <i className="fa-solid fa-magnifying-glass"></i>
                                </button>
                            </form>
                        </div>

                    </div>
                </div>

                {/* MAIN NAVIGATION */}
                <nav className="nav-container" id="navbar">
                    <div className="nav-inner">

    {/* Hamburger Button */}
    <button className="menu-btn" onClick={toggleMenu}>
        <i className="fa-solid fa-bars"></i>
    </button>

    {/* Logo */}
    <Link to="/" className="nav-logo">
        <img
            src="/Assets/images/logo/MACHICA-GROUP_LOGO.png"
            alt="Machica Group"
        />
    </Link>

    {/* MOBILE SEARCH */}
    <form className="mobile-search" onSubmit={handleSearch}>
        <input
            type="search"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button type="submit" aria-label="Search">
            <i className="fa-solid fa-magnifying-glass"></i>
        </button>
    </form>

                        {/* NAVIGATION LINKS */}
                        <div
                            className={`mobile-menu-overlay ${menuOpen ? "show" : ""}`}
                            onClick={closeMenu}
                        >
                            <ul
                                className={`nav-links ${menuOpen ? "active" : ""}`}
                                onClick={(e) => e.stopPropagation()}
                            >

                                {/* MOBILE DRAWER HEADER */}
                                <li className="drawer-header">
                                    <Link to="/" onClick={closeMenu}>
                                        <img
                                            src="/Assets/images/logo/MACHICA-GROUP_LOGO.png"
                                            alt="Machica Group"
                                        />
                                    </Link>

                                    <button
                                        className="drawer-close"
                                        onClick={closeMenu}
                                        type="button"
                                        aria-label="Close menu"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </li>

                                {/* HOME */}
                                <li>
                                    <Link to="/" onClick={closeMenu}>
                                        Home
                                    </Link>
                                </li>

                                {/* ABOUT US */}
                                <li className={`dropdown ${activeDropdown === "about" ? "active" : ""}`}>
                                    <div className="nav-item-row">
                                        <Link to="/about-us" onClick={closeMenu}>
                                            About Us
                                        </Link>

                                        <button
                                            className="dropdown-toggle"
                                            onClick={() => toggleDropdown("about")}
                                            type="button"
                                            aria-label="Expand About Us"
                                        >
                                            <i className="fas fa-chevron-down"></i>
                                        </button>
                                    </div>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <Link to="/leader" onClick={closeMenu}>
                                                Our Leaders
                                            </Link>
                                        </li>

                                        <li>
                                            <Link to="/career" onClick={closeMenu}>
                                                Career
                                            </Link>
                                        </li>
                                    </ul>
                                </li>

                                {/* SERVICES */}
                                <li className={`dropdown ${activeDropdown === "services" ? "active" : ""}`}>
                                    <div className="nav-item-row">
                                        <Link to="/services" onClick={closeMenu}>
                                            Our Services
                                        </Link>

                                        <button
                                            className="dropdown-toggle"
                                            onClick={() => toggleDropdown("services")}
                                            type="button"
                                            aria-label="Expand Services"
                                        >
                                            <i className="fas fa-chevron-down"></i>
                                        </button>
                                    </div>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <Link
                                                to="/Comprehensive-Tax-Solutions"
                                                onClick={closeMenu}
                                            >
                                                Comprehensive Tax Solutions (Domestic &amp; International)
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/corporate-formation"
                                                onClick={closeMenu}
                                            >
                                                Corporate Formation and Structuring
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/employee-benefits"
                                                onClick={closeMenu}
                                            >
                                                Employee Benefits &amp; Actuarial Consulting
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/financial-reporting"
                                                onClick={closeMenu}
                                            >
                                                Financial Reporting, Budgeting &amp; Analysis
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/regulatory-compliance"
                                                onClick={closeMenu}
                                            >
                                                Regulatory Compliance &amp; Business Support
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/transfer-pricing"
                                                onClick={closeMenu}
                                            >
                                                Transfer Pricing &amp; Valuation Advisory
                                            </Link>
                                        </li>
                                    </ul>
                                </li>

                                {/* CORPORATE EVENTS */}
                                <li>
                                    <Link to="/corporate-event" onClick={closeMenu}>
                                        Corporate Events
                                    </Link>
                                </li>

                                {/* CAREERS */}
                                <li>
                                    <Link to="/career" onClick={closeMenu}>
                                        Careers
                                    </Link>
                                </li>

                                {/* CONTACT */}
                                <li>
                                    <Link to="/contact-us" onClick={closeMenu}>
                                        Contact Us
                                    </Link>
                                </li>

                                {/* REGISTER */}
                                <li>
                                    <Link to="/inquiry-form" onClick={closeMenu}>
                                        Register
                                    </Link>
                                </li>

                            </ul>
                        </div>

                    </div>
                </nav>
            </header>
        </>
    );
}

export default Header;
