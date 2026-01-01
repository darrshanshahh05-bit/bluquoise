import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import FloatingButton from '@/components/layout/FloatingButton'
import ClientLayoutWrapper from '@/components/layout/ClientLayoutWrapper'
import './globals.css'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#1ED1AD',
}

export const metadata: Metadata = {
    metadataBase: new URL('https://www.bluquoise.com'),
    title: {
        default: 'Bluquoise | AI-Powered Software Development & IT Solutions in India',
        template: '%s | Bluquoise'
    },
    description: 'Bluquoise is a leading software development company in India offering AI development, web & mobile app development, UI/UX design, and MVP development. Get expert engineers deployed in 48 hours.',
    keywords: [
        // Company & Brand
        'Bluquoise', 'Bluquoise software', 'Bluquoise India', 'Bluquoise development',

        // Core Software Development
        'software development company India', 'software development services', 'custom software development',
        'software engineering company', 'software solutions provider', 'enterprise software development',
        'bespoke software development', 'offshore software development', 'software outsourcing India',
        'software development agency', 'software consulting services', 'IT software development',
        'application development company', 'software product development', 'software development outsourcing',

        // AI & Machine Learning
        'AI development services', 'artificial intelligence company India', 'machine learning development',
        'AI solutions provider', 'AI consulting services', 'AI integration services', 'AI automation',
        'ChatGPT integration', 'GPT-4 development', 'LLM development', 'large language model integration',
        'OpenAI integration', 'AI chatbot development', 'conversational AI', 'intelligent automation',
        'natural language processing NLP', 'computer vision development', 'deep learning solutions',
        'AI ML development', 'predictive analytics', 'AI powered applications', 'generative AI development',
        'RAG pipeline development', 'vector database implementation', 'AI agent development',
        'machine learning consulting', 'neural network development', 'AI transformation',

        // Web Development
        'web development company India', 'web application development', 'web development services',
        'custom web development', 'full stack web development', 'frontend development',
        'backend development', 'React development company', 'React.js developers India',
        'Next.js development', 'Next.js developers', 'Node.js development', 'Node.js developers India',
        'TypeScript development', 'JavaScript development', 'Vue.js development', 'Angular development',
        'Express.js development', 'web app development', 'progressive web app PWA',
        'single page application SPA', 'responsive web design', 'web portal development',
        'e-commerce website development', 'CMS development', 'headless CMS', 'Jamstack development',
        'API development', 'REST API development', 'GraphQL development', 'microservices development',
        'serverless development', 'web application design', 'website development India',

        // Mobile App Development
        'mobile app development India', 'mobile application development', 'iOS app development',
        'Android app development', 'React Native development', 'React Native developers India',
        'cross platform app development', 'hybrid app development', 'Flutter development',
        'Swift development', 'Kotlin development', 'mobile app design', 'iPhone app development',
        'iPad app development', 'Android developers India', 'iOS developers India',
        'mobile app company India', 'native mobile development', 'mobile application company',
        'mobile app development services', 'smartphone app development', 'tablet app development',

        // UI/UX Design
        'UI UX design agency', 'UI UX design services India', 'user experience design',
        'user interface design', 'product design company', 'UX design agency India',
        'UI design services', 'UX research services', 'user experience consulting',
        'interaction design', 'visual design services', 'design thinking agency',
        'wireframing services', 'prototyping services', 'Figma design', 'design system development',
        'mobile app UI design', 'web app UI design', 'SaaS UI design', 'dashboard design',
        'UX audit services', 'usability testing', 'UI UX consulting',

        // MVP Development
        'MVP development India', 'MVP development company', 'minimum viable product development',
        'startup MVP development', 'rapid MVP development', 'MVP design and development',
        'lean startup development', 'proof of concept development', 'product validation',
        'agile MVP development', 'MVP to scale', 'startup tech partner',

        // Product Strategy
        'product strategy consulting', 'digital transformation services', 'technology consulting India',
        'IT consulting company India', 'digital strategy consulting', 'product roadmap development',
        'product management consulting', 'technology advisory', 'digital product strategy',
        'business technology consulting', 'innovation consulting', 'digital innovation',

        // Cloud & DevOps
        'cloud development services', 'AWS development', 'Azure development', 'Google Cloud development',
        'cloud migration services', 'cloud consulting India', 'DevOps services India',
        'DevOps consulting', 'CI CD implementation', 'Docker development', 'Kubernetes development',
        'cloud native development', 'infrastructure as code', 'cloud architecture',
        'microservices architecture', 'serverless architecture', 'cloud optimization',

        // Database & Backend
        'database development', 'PostgreSQL development', 'MongoDB development', 'MySQL development',
        'database design', 'database optimization', 'NoSQL development', 'Redis implementation',
        'data engineering', 'ETL development', 'data pipeline development', 'data warehouse',

        // E-commerce & FinTech
        'ecommerce development India', 'online store development', 'Shopify development',
        'payment gateway integration', 'fintech development', 'fintech app development',
        'banking software development', 'payment processing solutions', 'digital wallet development',
        'cryptocurrency development', 'blockchain development', 'trading platform development',

        // Healthcare & EdTech
        'healthcare software development', 'healthtech development', 'telemedicine app development',
        'patient portal development', 'EHR integration', 'HIPAA compliant development',
        'edtech development', 'e-learning platform development', 'LMS development',
        'online education platform', 'educational app development',

        // Enterprise Solutions
        'enterprise application development', 'ERP development', 'CRM development',
        'business process automation', 'workflow automation', 'enterprise integration',
        'legacy system modernization', 'digital workplace solutions', 'enterprise mobility',
        'B2B software development', 'B2C application development', 'SaaS development',
        'SaaS product development', 'white label software', 'multi tenant application',

        // Technologies & Frameworks
        'Python development India', 'Java development company', 'PHP development',
        'Ruby on Rails development', 'Go development', 'Rust development', '.NET development',
        'Spring Boot development', 'Django development', 'Laravel development',
        'FastAPI development', 'NestJS development', 'Prisma development',

        // Testing & QA
        'software testing services', 'QA services India', 'automated testing',
        'manual testing services', 'performance testing', 'security testing',
        'test automation', 'Selenium testing', 'Cypress testing', 'quality assurance',

        // Industry Solutions
        'retail software development', 'logistics software development', 'supply chain software',
        'real estate app development', 'travel app development', 'food delivery app development',
        'on demand app development', 'marketplace development', 'booking platform development',
        'hospitality software', 'insurance software development', 'legal tech development',

        // Hiring & Team Augmentation
        'hire software developers India', 'hire React developers', 'hire Node.js developers',
        'hire AI developers', 'hire mobile app developers', 'dedicated development team',
        'staff augmentation India', 'remote developers India', 'offshore development team',
        'IT staff augmentation', 'team extension services', 'contract developers',

        // Geographic Keywords
        'software company Mumbai', 'software development Mumbai', 'tech company India',
        'IT company Mumbai', 'software developers India', 'Indian software company',
        'South Asia software development', 'Asia Pacific tech company',

        // Service Models
        'fixed price development', 'time and material development', 'dedicated team model',
        'agile development services', 'scrum development', 'sprint based development',
        'turnkey software solutions', 'end to end development', 'full cycle development',

        // Emerging Technologies
        'IoT development', 'Internet of Things development', 'AR VR development',
        'augmented reality development', 'virtual reality development', 'metaverse development',
        'Web3 development', 'smart contract development', 'NFT development',
        'RPA development', 'robotic process automation', 'low code development',

        // Security
        'secure software development', 'application security', 'cybersecurity development',
        'penetration testing', 'security audit', 'data protection solutions',

        // Support & Maintenance
        'software maintenance services', 'application support', '24/7 support',
        'software upgrade services', 'legacy modernization', 'code refactoring',

        // Business Terms
        'cost effective development', 'affordable software development', 'budget friendly development',
        'fast time to market', 'rapid application development', 'quick deployment',
        'scalable solutions', 'reliable software partner', 'trusted technology partner',
        'best software company India', 'top developers India', 'leading tech company',
        'award winning developers', 'certified developers', 'experienced development team'
    ],
    authors: [{ name: 'Bluquoise', url: 'https://www.bluquoise.com' }],
    creator: 'Bluquoise',
    publisher: 'Bluquoise',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    alternates: {
        canonical: 'https://www.bluquoise.com',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://www.bluquoise.com',
        siteName: 'Bluquoise',
        title: 'Bluquoise | AI-Powered Software Development & IT Solutions',
        description: 'Leading software development company offering AI development, web & mobile apps, UI/UX design, and MVP development. Expert engineers deployed in 48 hours.',
        images: [
            {
                url: '/images/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Bluquoise - Engineering Tomorrow\'s Digital Excellence',
            }
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Bluquoise | AI-Powered Software Development & IT Solutions',
        description: 'Leading software development company offering AI development, web & mobile apps, UI/UX design, and MVP development.',
        images: ['/images/og-image.jpg'],
        creator: '@bluquoise',
    },
    verification: {
        google: '0_4oy-SvHUAPhBlsa4FpBXfbK-MobyDGAEYuwqy2xC4',
    },
    category: 'technology',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                {/* Google Tag Manager */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                        })(window,document,'script','dataLayer','GTM-W4WLZLFS');`,
                    }}
                />
                {/* Google Analytics */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-EKNBGRVEK3"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', 'G-EKNBGRVEK3');
                        `,
                    }}
                />
                <link rel="icon" type="image/png" href="/favicon.png" />
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
                <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/manifest.json" />
            </head>
            <body className={inter.variable}>
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-W4WLZLFS"
                        height="0"
                        width="0"
                        style={{ display: 'none', visibility: 'hidden' }}
                    />
                </noscript>
                <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
            </body>
        </html>
    )
}
