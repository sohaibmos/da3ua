import Link from 'next/link';

export default function Home() {
    return (
        <>
            <section className="min-h-screen flex items-center justify-center px-4 pt-20">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-7xl font-bold font-heading text-white leading-tight mb-6 animate-fadeIn">
                        Creative.<br />Innovative.<br />Professional.
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto animate-fadeIn">
                        Transforming ideas into digital excellence
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn">
                        <Link
                            href="/contact"
                            className="px-8 py-4 bg-blue-600 text-white font-medium rounded-lg shadow-lg hover:bg-blue-700 transition-all transform hover:-translate-y-1"
                        >
                            Start Project
                        </Link>
                        <Link
                            href="/requests"
                            className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-medium rounded-lg hover:bg-white/20 transition-all flex items-center gap-2"
                        >
                            View Work
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 px-4 bg-white/5 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold font-heading text-white text-center mb-12">
                        Our Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service) => (
                            <div
                                key={service.title}
                                className="bg-white/10 backdrop-blur-lg p-8 rounded-xl hover:transform hover:-translate-y-2 transition-all"
                            >
                                <div className="text-3xl text-red-400 mb-4">{service.icon}</div>
                                <h3 className="text-xl font-bold font-heading text-white mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-white/80">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold font-heading text-white text-center mb-12">
                        Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div
                                key={project.title}
                                className="bg-black/60 backdrop-blur-lg p-8 rounded-xl relative"
                            >
                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium"
                                    style={{
                                        backgroundColor: getStatusColor(project.status).bg,
                                        color: getStatusColor(project.status).text
                                    }}
                                >
                                    {project.status}
                                </div>
                                <h3 className="text-xl font-bold font-heading text-white mb-4">
                                    {project.title}
                                </h3>
                                <p className="text-white/80 mb-6">{project.description}</p>
                                <div className="flex gap-4 text-white/60 text-sm">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                                        </svg>
                                        {project.category}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                                        </svg>
                                        {project.duration}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link
                            href="/requests"
                            className="inline-block px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-medium rounded-lg hover:bg-white/20 transition-all"
                        >
                            View All Projects
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

const services = [
    {
        icon: '💻',
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies',
    },
    {
        icon: '📱',
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications for iOS and Android',
    },
    {
        icon: '🎨',
        title: 'UI/UX Design',
        description: 'User-centered design solutions that enhance user experience',
    },
    {
        icon: '📈',
        title: 'Digital Marketing',
        description: 'Strategic marketing solutions to grow your online presence',
    },
];

const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'Full-stack online shopping solution with payment integration',
        category: 'Web Development',
        duration: '3 months',
        status: 'completed',
    },
    {
        title: 'Fitness App',
        description: 'Mobile application for workout tracking and nutrition planning',
        category: 'Mobile Development',
        duration: '2 months',
        status: 'in-progress',
    },
    {
        title: 'AI Dashboard',
        description: 'Analytics dashboard with machine learning integration',
        category: 'Data Science',
        duration: 'Planning Phase',
        status: 'pending',
    },
];

function getStatusColor(status: string) {
    switch (status) {
        case 'completed':
            return { bg: 'rgba(76, 175, 80, 0.2)', text: '#4caf50' };
        case 'in-progress':
            return { bg: 'rgba(33, 150, 243, 0.2)', text: '#2196f3' };
        case 'pending':
            return { bg: 'rgba(255, 193, 7, 0.2)', text: '#ffc107' };
        default:
            return { bg: 'rgba(158, 158, 158, 0.2)', text: '#9e9e9e' };
    }
}
