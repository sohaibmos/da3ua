import type { Metadata } from 'next';
import { Space_Grotesk, Poppins } from 'next/font/google';
import Navigation from '@/components/Navigation';
import '@/styles/globals.css';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    display: 'swap',
});

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-poppins',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'DA3UA - Creative Digital Solutions',
    description: 'Transform your ideas into digital excellence with our professional web development, mobile apps, and digital marketing solutions.',
    keywords: 'digital solutions, web development, mobile apps, UI/UX design, digital marketing',
    authors: [{ name: 'DA3UA' }],
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://da3ua.com',
        siteName: 'DA3UA',
        title: 'DA3UA - Creative Digital Solutions',
        description: 'Transform your ideas into digital excellence with our professional digital solutions.',
        images: [
            {
                url: 'https://da3ua.com/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'DA3UA - Creative Digital Solutions',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'DA3UA - Creative Digital Solutions',
        description: 'Transform your ideas into digital excellence with our professional digital solutions.',
        images: ['https://da3ua.com/og-image.jpg'],
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${spaceGrotesk.variable} ${poppins.variable}`}>
            <body className="min-h-screen flex flex-col bg-gradient-to-r from-blue-600 via-red-400 to-green-400 text-gray-800">
                <Navigation />
                <main className="flex-1">
                    {children}
                </main>
                <footer className="bg-black/90 backdrop-blur-lg text-white py-16 relative z-10">
                    {/* Footer content will go here */}
                </footer>
            </body>
        </html>
    );
}
