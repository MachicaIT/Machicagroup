
import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../Styles/style2.css";

const searchPages = [
    {
        title: "About Us",
        category: "Company",
        description: "Learn about Machica Group, our history, mission, vision, and professional expertise.",
        keywords: ["about", "company", "history", "machica", "1999"],
        path: "/About-Us"
    },
    {
        title: "Our Services",
        category: "Services",
        description: "Explore our accounting, auditing, assurance, taxation, and business consulting services.",
        keywords: ["services", "accounting", "audit", "assurance", "consulting"],
        path: "/services"
    },
    {
        title: "Comprehensive Tax Solutions",
        category: "Services",
        description: "Professional tax compliance, tax planning, domestic and international taxation services.",
        keywords: ["tax", "taxation", "tax compliance", "tax planning", "BIR", "tax advisory"],
        path: "/Comprehensive-Tax-Solutions"
    },
    {
        title: "Corporate Formation and Structuring",
        category: "Services",
        description: "Business registration, company incorporation, and corporate structuring solutions.",
        keywords: ["corporate", "formation", "registration", "SEC", "incorporation", "business"],
        path: "/corporate-formation"
    },
    {
        title: "Employee Benefits",
        category: "Services",
        description: "Employee benefits, actuarial consulting, compensation, and retirement solutions.",
        keywords: ["employee", "benefits", "actuarial", "retirement", "pension"],
        path: "/employee-benefits"
    },
    {
        title: "Financial Reporting",
        category: "Services",
        description: "Financial reporting, budgeting, financial statement preparation, and analysis.",
        keywords: ["financial", "reporting", "budgeting", "analysis", "statements"],
        path: "/financial-reporting"
    },
    {
        title: "Regulatory Compliance",
        category: "Services",
        description: "Regulatory compliance, statutory requirements, and business support services.",
        keywords: ["regulatory", "compliance", "statutory", "requirements"],
        path: "/regulatory-compliance"
    },
    {
        title: "Transfer Pricing",
        category: "Services",
        description: "Transfer pricing and business valuation advisory services.",
        keywords: ["transfer", "pricing", "valuation", "advisory"],
        path: "/transfer-pricing"
    },
    {
        title: "Our Leaders",
        category: "Company",
        description: "Meet the leaders and professionals behind Machica Group.",
        keywords: ["leader", "leaders", "management", "team", "officers"],
        path: "/leader"
    },
    {
        title: "Careers",
        category: "Opportunities",
        description: "Explore career opportunities and job openings at Machica Group.",
        keywords: ["career", "careers", "jobs", "hiring", "employment"],
        path: "/Career"
    },
    {
        title: "Corporate Events",
        category: "Company",
        description: "Explore Machica Group celebrations, activities, and corporate events.",
        keywords: ["corporate", "events", "celebration", "anniversary"],
        path: "/Corporate-event"
    },
    {
        title: "Contact Us",
        category: "Information",
        description: "Contact Machica Group for inquiries, appointments, and assistance.",
        keywords: ["contact", "email", "phone", "address", "inquiry", "Makati"],
        path: "/Contact-Us"
    },
    {
        title: "Registration",
        category: "Information",
        description: "Submit your business inquiry or service registration.",
        keywords: ["register", "registration", "form", "inquiry"],
        path: "/inquiry-form"
    }
];

function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const [searchInput, setSearchInput] = useState(query);

    const searchWords = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

    const results = searchWords.length
        ? searchPages.map((page) => {
            const searchableText = [
                page.title,
                page.category,
                page.description,
                ...page.keywords
            ].join(" ").toLowerCase();

            const matchedWords = searchWords.filter(word =>
                searchableText.includes(word)
            );

            return {
                ...page,
                score: matchedWords.length
            };
        })
        .filter(page => page.score > 0)
        .sort((a, b) => b.score - a.score)
        : [];

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchParams({ q: searchInput.trim() });
    };

    return (
        <div className="search-page">

            <section className="search-hero">
                <div className="search-container">
                    <span className="search-label">MACHICA GROUP</span>

                    <h1>Search Results</h1>

                    <p>
                        Find the information and professional services
                        you need.
                    </p>

                    <form className="search-results-form" onSubmit={handleSearch}>
                        <input
                            type="search"
                            placeholder="Search services, pages, or information..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                        />

                        <button type="submit">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            Search
                        </button>
                    </form>
                </div>
            </section>

            <section className="search-content">
                <div className="search-container">

                    {query ? (
                        <>
                            <div className="search-summary">
                                <h2>Results for "{query}"</h2>
                                <p>
                                    {results.length} result(s) found
                                </p>
                            </div>

                            {results.length > 0 ? (
                                <div className="search-results-list">
                                    {results.map((page) => (
                                        <article
                                            className="search-result-card"
                                            key={page.path}
                                        >
                                            <span className="result-category">
                                                {page.category}
                                            </span>

                                            <h3>
                                                <Link to={page.path}>
                                                    {page.title}
                                                </Link>
                                            </h3>

                                            <p>{page.description}</p>

                                            <Link
                                                to={page.path}
                                                className="result-link"
                                            >
                                                View Page
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <div className="no-search-results">
                                    <i className="fa-solid fa-magnifying-glass"></i>
                                    <h3>No Results Found</h3>
                                    <p>
                                        We couldn't find anything matching
                                        "{query}". Try another keyword.
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="no-search-results">
                            <i className="fa-solid fa-magnifying-glass"></i>
                            <h3>What are you looking for?</h3>
                            <p>
                                Enter a keyword to search Machica Group's
                                website.
                            </p>
                        </div>
                    )}

                </div>
            </section>

        </div>
    );
}

export default Search;
