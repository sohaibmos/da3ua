'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-lg border-b border-black/10 z-50 py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold font-heading tracking-tight text-gray-900">
                    DA3UA
                </Link>

                <button 
                    className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <svg 
                        className="w-6 h-6" 
                        fill="none" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                    >
                        {isMobileMenuOpen ? (
                            <path d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                <ul className={`${
                    isMobileMenuOpen 
                        ? 'absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg py-4 border-b border-black/10'
                        : 'hidden'
                    } md:flex md:relative md:top-auto md:bg-transparent md:border-none md:p-0 md:items-center md:space-x-8`}
                >
                    <li>
                        <Link 
                            href="/"
                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href="/requests"
                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            Requests
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href="/contact"
                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            Contact
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href="/privacy-policy"
                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            Privacy
                        </Link>
                    </li>
                    <li>
                        <Link 
                            href="/terms-of-service"
                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                            Terms
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
