// Case Studies Data - 24 industry-specific case studies

export interface CaseStudy {
    slug: string;
    title: string;
    client: string;
    industry: string;
    industrySlug: string;
    service: string;
    serviceSlug: string;
    thumbnail: string;
    heroImage: string;
    duration: string;
    year: string;
    summary: string;
    challenge: string;
    solution: string;
    results: {
        metric: string;
        value: string;
        description: string;
    }[];
    techStack: string[];
    testimonial?: {
        quote: string;
        author: string;
        role: string;
    };
    relatedCaseStudies: string[];
}

// Service image mapping for case studies
const serviceImages: Record<string, string> = {
    'ai-development': '/images/case-studies/ai-development.png',
    'product-strategy': '/images/case-studies/product-strategy.png',
    'ui-ux': '/images/case-studies/ui-ux-design.png',
    'mobile': '/images/case-studies/mobile-development.png',
    'web': '/images/case-studies/web-development.png',
    'mvp': '/images/case-studies/mvp-development.png',
};

// Helper to get image for a service
export const getServiceImage = (serviceSlug: string): string => {
    return serviceImages[serviceSlug] || '/images/case-studies/ai-development.png';
};

export const caseStudies: CaseStudy[] = [
    // AI DEVELOPMENT CASE STUDIES

    {
        slug: 'smartcart-recommendations',
        title: 'AI-Powered Product Recommendations Engine',
        client: 'SmartCart',
        industry: 'E-Commerce',
        industrySlug: 'ecommerce',
        service: 'AI Development',
        serviceSlug: 'ai-development',
        thumbnail: '/images/case-studies/smartcart-thumb.jpg',
        heroImage: '/images/case-studies/smartcart-hero.jpg',
        duration: '4 months',
        year: '2024',
        summary: 'Developed a personalized recommendation engine that increased average order value by 35% and conversion rates by 28%.',
        challenge: 'SmartCart\'s e-commerce platform had millions of products but struggled with low conversion rates. Generic recommendations weren\'t resonating with customers.',
        solution: 'We built a hybrid recommendation system using collaborative filtering and deep learning, processing real-time user behavior to serve personalized product suggestions across the entire customer journey.',
        results: [
            { metric: 'Order Value', value: '+35%', description: 'Increase in average order value' },
            { metric: 'Conversion Rate', value: '+28%', description: 'Improvement in checkout conversions' },
            { metric: 'Engagement', value: '+45%', description: 'Increase in product page visits' },
            { metric: 'Revenue', value: '+$8M', description: 'Additional annual revenue generated' },
        ],
        techStack: ['Python', 'TensorFlow', 'Redis', 'Kafka', 'AWS', 'BigQuery'],
        relatedCaseStudies: ['routemaster-logistics', 'learniq-ai-tutor'],
    },
    {
        slug: 'routemaster-logistics',
        title: 'AI Route Optimization for Fleet Management',
        client: 'RouteMaster Logistics',
        industry: 'Logistics & Supply Chain',
        industrySlug: 'logistics',
        service: 'AI Development',
        serviceSlug: 'ai-development',
        thumbnail: '/images/case-studies/routemaster-thumb.jpg',
        heroImage: '/images/case-studies/routemaster-hero.jpg',
        duration: '5 months',
        year: '2024',
        summary: 'Created an AI-powered route optimization system that reduced fuel costs by 23% and improved delivery times by 40%.',
        challenge: 'RouteMaster managed 500+ delivery vehicles across the country but relied on manual route planning. Inefficient routes were costing millions in fuel and causing missed delivery windows.',
        solution: 'We developed a real-time AI routing system using reinforcement learning that considers traffic, weather, vehicle capacity, and delivery windows to generate optimal routes dynamically.',
        results: [
            { metric: 'Fuel Savings', value: '23%', description: 'Reduction in fuel consumption' },
            { metric: 'Delivery Speed', value: '+40%', description: 'Faster average delivery times' },
            { metric: 'On-Time Rate', value: '98%', description: 'Improvement in on-time deliveries' },
            { metric: 'Cost Savings', value: '$3.2M', description: 'Annual operational savings' },
        ],
        techStack: ['Python', 'TensorFlow', 'Google OR-Tools', 'Redis', 'Kafka', 'PostgreSQL'],
        relatedCaseStudies: ['smartcart-recommendations', 'learniq-ai-tutor'],
    },
    {
        slug: 'learniq-ai-tutor',
        title: 'AI-Powered Personalized Learning Tutor',
        client: 'LearnIQ Education',
        industry: 'EdTech',
        industrySlug: 'edtech',
        service: 'AI Development',
        serviceSlug: 'ai-development',
        thumbnail: '/images/case-studies/learniq-thumb.jpg',
        heroImage: '/images/case-studies/learniq-hero.jpg',
        duration: '5 months',
        year: '2024',
        summary: 'Built an AI tutor using GPT-4 that adapts to each student\'s learning style, improving test scores by 32%.',
        challenge: 'LearnIQ wanted to provide personalized tutoring at scale but couldn\'t afford to hire enough human tutors. Generic learning paths weren\'t engaging students effectively.',
        solution: 'We developed an AI tutor powered by GPT-4 with RAG capabilities, trained on curriculum content. The system adapts explanations based on student learning styles and provides instant, contextual feedback.',
        results: [
            { metric: 'Test Scores', value: '+32%', description: 'Average improvement in test scores' },
            { metric: 'Engagement', value: '+65%', description: 'Increase in daily active usage' },
            { metric: 'Completion', value: '89%', description: 'Course completion rate' },
            { metric: 'Student Reach', value: '500K+', description: 'Students using the platform' },
        ],
        techStack: ['GPT-4', 'LangChain', 'Pinecone', 'Next.js', 'PostgreSQL', 'Vercel'],
        testimonial: {
            quote: 'Our AI tutor has democratized access to quality education. Students love the personalized experience.',
            author: 'Maria Chen',
            role: 'CEO, LearnIQ Education',
        },
        relatedCaseStudies: ['smartcart-recommendations', 'routemaster-logistics'],
    },

    // PRODUCT STRATEGY CASE STUDIES


    {
        slug: 'flexship-transformation',
        title: 'Logistics Digital Transformation Strategy',
        client: 'FlexShip',
        industry: 'Logistics & Supply Chain',
        industrySlug: 'logistics',
        service: 'Product Strategy',
        serviceSlug: 'product-strategy',
        thumbnail: '/images/case-studies/flexship-thumb.jpg',
        heroImage: '/images/case-studies/flexship-hero.jpg',
        duration: '4 months',
        year: '2024',
        summary: 'Developed digital transformation roadmap for a 3PL provider, increasing operational efficiency by 45%.',
        challenge: 'FlexShip operated on legacy systems with manual processes. They were losing clients to tech-enabled competitors and needed a comprehensive digital strategy.',
        solution: 'We assessed their technology landscape, prioritized digital initiatives by ROI, and created a 24-month transformation roadmap covering customer portal, warehouse automation, and real-time tracking.',
        results: [
            { metric: 'Efficiency', value: '+45%', description: 'Operational efficiency gains' },
            { metric: 'Client Retention', value: '98%', description: 'Improved from 78%' },
            { metric: 'New Clients', value: '+30%', description: 'Growth in new business' },
            { metric: 'Cost Savings', value: '$4M', description: 'Annual operational savings' },
        ],
        techStack: ['Digital Assessment', 'Technology Roadmap', 'Change Management', 'ROI Analysis', 'Vendor Selection'],
        relatedCaseStudies: [],
    },

    // UI/UX DESIGN CASE STUDIES
    {
        slug: 'shopease-checkout-redesign',
        title: 'E-Commerce Checkout Experience Redesign',
        client: 'ShopEase',
        industry: 'E-Commerce',
        industrySlug: 'ecommerce',
        service: 'UI/UX Design',
        serviceSlug: 'ui-ux',
        thumbnail: '/images/case-studies/shopease-thumb.jpg',
        heroImage: '/images/case-studies/shopease-hero.jpg',
        duration: '2 months',
        year: '2024',
        summary: 'Redesigned checkout flow that reduced cart abandonment by 35% and increased mobile conversions by 50%.',
        challenge: 'ShopEase had a 72% cart abandonment rate, primarily due to a complex 5-step checkout process. Mobile users especially struggled with small touch targets and too many form fields.',
        solution: 'We conducted user research, heat mapping, and usability testing to redesign the checkout into a streamlined single-page experience with smart defaults, guest checkout, and mobile-optimized inputs.',
        results: [
            { metric: 'Abandonment', value: '-35%', description: 'Reduction in cart abandonment' },
            { metric: 'Mobile Conv.', value: '+50%', description: 'Increase in mobile conversions' },
            { metric: 'Checkout Time', value: '-60%', description: 'Faster checkout completion' },
            { metric: 'Revenue', value: '+$3M', description: 'Additional annual revenue' },
        ],
        techStack: ['Figma', 'Hotjar', 'UserTesting', 'A/B Testing', 'Accessibility Audit'],
        testimonial: {
            quote: 'The new checkout flow is incredible. Our customers love how fast and easy it is to complete purchases.',
            author: 'James Wilson',
            role: 'VP of E-Commerce, ShopEase',
        },
        relatedCaseStudies: ['edupath-platform', 'carelink-patient-portal', 'snackbox-mobile-app'],
    },
    {
        slug: 'edupath-platform',
        title: 'EdTech Learning Platform UX Redesign',
        client: 'EduPath',
        industry: 'EdTech',
        industrySlug: 'edtech',
        service: 'UI/UX Design',
        serviceSlug: 'ui-ux',
        thumbnail: '/images/case-studies/edupath-thumb.jpg',
        heroImage: '/images/case-studies/edupath-hero.jpg',
        duration: '3 months',
        year: '2024',
        summary: 'Redesigned learning platform UX that improved course completion rates by 45% and NPS by 25 points.',
        challenge: 'EduPath\'s online learning platform had low engagement and completion rates. Students found the interface confusing and lost motivation before finishing courses.',
        solution: 'We redesigned the learning experience with gamification elements, progress visualization, social learning features, and a clean interface that reduces cognitive load.',
        results: [
            { metric: 'Completion', value: '+45%', description: 'Improvement in course completion' },
            { metric: 'NPS', value: '+25', description: 'Point increase in Net Promoter Score' },
            { metric: 'Daily Active', value: '+80%', description: 'Increase in daily active users' },
            { metric: 'Session Time', value: '+35%', description: 'Longer average session duration' },
        ],
        techStack: ['Figma', 'Maze', 'Principle', 'Storybook', 'Design System'],
        relatedCaseStudies: ['shopease-checkout-redesign', 'carelink-patient-portal', 'snackbox-mobile-app'],
    },
    {
        slug: 'carelink-patient-portal',
        title: 'Healthcare Patient Portal Redesign',
        client: 'CareLink Medical',
        industry: 'Healthcare',
        industrySlug: 'healthcare',
        service: 'UI/UX Design',
        serviceSlug: 'ui-ux',
        thumbnail: '/images/case-studies/carelink-thumb.jpg',
        heroImage: '/images/case-studies/carelink-hero.jpg',
        duration: '4 months',
        year: '2024',
        summary: 'Redesigned patient portal with focus on accessibility, reducing support calls by 40% and increasing patient satisfaction.',
        challenge: 'CareLink\'s patient portal was outdated and difficult to navigate, especially for elderly patients. High support call volume was overwhelming staff, and patient satisfaction was declining.',
        solution: 'We conducted accessibility audits and usability studies with patients across age groups. Redesigned with WCAG 2.1 AA compliance, larger touch targets, simplified navigation, and clear health information presentation.',
        results: [
            { metric: 'Support Calls', value: '-40%', description: 'Reduction in support inquiries' },
            { metric: 'Satisfaction', value: '+55%', description: 'Improvement in patient satisfaction' },
            { metric: 'Adoption', value: '85%', description: 'Patient portal adoption rate' },
            { metric: 'Accessibility', value: 'AA', description: 'WCAG 2.1 compliance achieved' },
        ],
        techStack: ['Figma', 'Axe', 'UserTesting', 'WCAG Audit', 'Design System'],
        relatedCaseStudies: ['shopease-checkout-redesign', 'edupath-platform', 'snackbox-mobile-app'],
    },
    {
        slug: 'snackbox-mobile-app',
        title: 'CPG Brand Mobile App Design',
        client: 'SnackBox',
        industry: 'Consumer Packed Goods',
        industrySlug: 'cpg',
        service: 'UI/UX Design',
        serviceSlug: 'ui-ux',
        thumbnail: '/images/case-studies/snackbox-thumb.jpg',
        heroImage: '/images/case-studies/snackbox-hero.jpg',
        duration: '2 months',
        year: '2024',
        summary: 'Designed a subscription snack box app with gamification that achieved 4.8 App Store rating and 60% repeat orders.',
        challenge: 'SnackBox wanted to launch a mobile app for their subscription service but needed to differentiate from competitors. The app needed to drive engagement beyond just ordering.',
        solution: 'We designed an engaging mobile experience with snack discovery quizzes, personalization features, social sharing, rewards program, and a frictionless subscription management flow.',
        results: [
            { metric: 'App Rating', value: '4.8', description: 'Average App Store rating' },
            { metric: 'Repeat Orders', value: '60%', description: 'Monthly repeat order rate' },
            { metric: 'App Downloads', value: '100K+', description: 'Downloads in first 3 months' },
            { metric: 'Engagement', value: '+70%', description: 'vs. mobile web engagement' },
        ],
        techStack: ['Figma', 'Principle', 'Lottie Animations', 'Storybook', 'Design System'],
        relatedCaseStudies: ['shopease-checkout-redesign', 'edupath-platform', 'carelink-patient-portal'],
    },

    // MOBILE DEVELOPMENT CASE STUDIES

    {
        slug: 'driverpro-fleet-app',
        title: 'Logistics Driver Mobile App',
        client: 'DriverPro',
        industry: 'Logistics & Supply Chain',
        industrySlug: 'logistics',
        service: 'Mobile Development',
        serviceSlug: 'mobile',
        thumbnail: '/images/case-studies/driverpro-thumb.jpg',
        heroImage: '/images/case-studies/driverpro-hero.jpg',
        duration: '3 months',
        year: '2024',
        summary: 'Developed a driver app with offline support and route optimization that improved delivery efficiency by 35%.',
        challenge: 'DriverPro\'s 2,000+ drivers used a paper-based system for deliveries. They needed a mobile solution that worked offline in areas with poor connectivity.',
        solution: 'We built a React Native app with robust offline-first architecture, GPS tracking, electronic proof of delivery, route optimization, and real-time dispatch updates.',
        results: [
            { metric: 'Efficiency', value: '+35%', description: 'Improvement in delivery efficiency' },
            { metric: 'Paper Costs', value: '-90%', description: 'Reduction in paper-based operations' },
            { metric: 'Disputes', value: '-70%', description: 'Fewer delivery disputes' },
            { metric: 'Driver Adoption', value: '95%', description: 'Active driver usage rate' },
        ],
        techStack: ['React Native', 'Realm DB', 'Google Maps SDK', 'Firebase', 'Socket.io'],
        relatedCaseStudies: ['studymate-student-app', 'quickbuy-shopping-app'],
    },
    {
        slug: 'studymate-student-app',
        title: 'EdTech Student Study App',
        client: 'StudyMate',
        industry: 'EdTech',
        industrySlug: 'edtech',
        service: 'Mobile Development',
        serviceSlug: 'mobile',
        thumbnail: '/images/case-studies/studymate-thumb.jpg',
        heroImage: '/images/case-studies/studymate-hero.jpg',
        duration: '4 months',
        year: '2024',
        summary: 'Created a gamified study app for K-12 students that achieved 1M+ downloads and improved learning outcomes by 40%.',
        challenge: 'StudyMate wanted to create a mobile app that would make studying fun for K-12 students. Previous attempts had low engagement and retention rates.',
        solution: 'We designed and built a gamified learning app with streaks, achievements, multiplayer quiz battles, flashcards with spaced repetition, and parent progress dashboards.',
        results: [
            { metric: 'Downloads', value: '1M+', description: 'Total app downloads' },
            { metric: 'Learning', value: '+40%', description: 'Improvement in test scores' },
            { metric: 'Daily Active', value: '65%', description: 'Daily active user rate' },
            { metric: 'Retention', value: '45%', description: '30-day retention rate' },
        ],
        techStack: ['React Native', 'Firebase', 'Lottie', 'RevenueCat', 'MixPanel'],
        testimonial: {
            quote: 'Kids actually want to study now! The gamification was the game-changer we needed.',
            author: 'Tom Richards',
            role: 'Founder, StudyMate',
        },
        relatedCaseStudies: ['driverpro-fleet-app', 'quickbuy-shopping-app'],
    },
    {
        slug: 'quickbuy-shopping-app',
        title: 'E-Commerce Shopping App',
        client: 'QuickBuy',
        industry: 'E-Commerce',
        industrySlug: 'ecommerce',
        service: 'Mobile Development',
        serviceSlug: 'mobile',
        thumbnail: '/images/case-studies/quickbuy-thumb.jpg',
        heroImage: '/images/case-studies/quickbuy-hero.jpg',
        duration: '5 months',
        year: '2024',
        summary: 'Built a high-performance shopping app with Apple Pay and AR try-on that drives 40% of total e-commerce revenue.',
        challenge: 'QuickBuy\'s mobile web experience couldn\'t match native app competitors. They needed a fast, engaging app to capture the mobile-first customer segment.',
        solution: 'We developed a React Native app with Apple/Google Pay, AR product visualization, personalized recommendations, push notifications, and a seamless checkout experience.',
        results: [
            { metric: 'Revenue Share', value: '40%', description: 'Of total revenue from app' },
            { metric: 'Conversion', value: '+65%', description: 'vs. mobile web' },
            { metric: 'Order Value', value: '+25%', description: 'Higher AOV vs. web' },
            { metric: 'App Rating', value: '4.8', description: 'Average app store rating' },
        ],
        techStack: ['React Native', 'Firebase', 'Stripe', 'ARKit', 'Redux', 'Algolia'],
        relatedCaseStudies: ['driverpro-fleet-app', 'studymate-student-app'],
    },

    // WEB DEVELOPMENT CASE STUDIES

    {
        slug: 'trackship-dashboard',
        title: 'Logistics Tracking Dashboard',
        client: 'TrackShip',
        industry: 'Logistics & Supply Chain',
        industrySlug: 'logistics',
        service: 'Web Development',
        serviceSlug: 'web',
        thumbnail: '/images/case-studies/trackship-thumb.jpg',
        heroImage: '/images/case-studies/trackship-hero.jpg',
        duration: '4 months',
        year: '2024',
        summary: 'Created a real-time tracking dashboard that improved customer satisfaction by 60% and reduced support tickets.',
        challenge: 'TrackShip\'s customers had no visibility into their shipments. High support call volume was straining resources, and customers were defecting to competitors with better tracking.',
        solution: 'We built a real-time tracking dashboard with React, featuring live map tracking, predictive ETAs, proactive notifications, and self-service issue resolution.',
        results: [
            { metric: 'Satisfaction', value: '+60%', description: 'Improvement in CSAT scores' },
            { metric: 'Support Tickets', value: '-55%', description: 'Reduction in "Where is my order?"' },
            { metric: 'Retention', value: '+25%', description: 'Improvement in customer retention' },
            { metric: 'Self-Service', value: '85%', description: 'Issues resolved without support' },
        ],
        techStack: ['React', 'Node.js', 'Socket.io', 'Mapbox', 'Redis', 'PostgreSQL'],
        relatedCaseStudies: ['homemarket-marketplace'],
    },

    {
        slug: 'homemarket-marketplace',
        title: 'Real Estate Marketplace Platform',
        client: 'HomeMarket',
        industry: 'Real Estate',
        industrySlug: 'real-estate',
        service: 'Web Development',
        serviceSlug: 'web',
        thumbnail: '/images/case-studies/homemarket-thumb.jpg',
        heroImage: '/images/case-studies/homemarket-hero.jpg',
        duration: '5 months',
        year: '2024',
        summary: 'Developed a real estate marketplace handling $100M+ in listings with advanced search and comparison tools.',
        challenge: 'HomeMarket needed a scalable marketplace that could handle thousands of listings, provide advanced search, and connect buyers with sellers seamlessly.',
        solution: 'We built a Next.js marketplace with Elasticsearch-powered search, mortgage calculators, neighborhood data integration, virtual tours, and secure messaging between parties.',
        results: [
            { metric: 'Listings', value: '$100M+', description: 'Total property value listed' },
            { metric: 'Users', value: '75K', description: 'Monthly active users' },
            { metric: 'Search Speed', value: '<200ms', description: 'Average search response time' },
            { metric: 'Lead Quality', value: '+80%', description: 'Improvement in lead quality' },
        ],
        techStack: ['Next.js', 'Node.js', 'Elasticsearch', 'PostgreSQL', 'AWS', 'MapBox'],
        relatedCaseStudies: ['trackship-dashboard'],
    },

    // MVP DEVELOPMENT CASE STUDIES
    {
        slug: 'coursecraft-mvp',
        title: 'EdTech Course Platform MVP',
        client: 'CourseCraft',
        industry: 'EdTech',
        industrySlug: 'edtech',
        service: 'MVP Development',
        serviceSlug: 'mvp',
        thumbnail: '/images/case-studies/coursecraft-thumb.jpg',
        heroImage: '/images/case-studies/coursecraft-hero.jpg',
        duration: '8 weeks',
        year: '2024',
        summary: 'Launched an online course platform MVP in 8 weeks that validated the market and secured $1.5M in seed funding.',
        challenge: 'CourseCraft founders had a vision for a niche professional development platform but needed to validate the market quickly before running out of runway.',
        solution: 'We built a focused MVP with core features: course creation, video hosting, progress tracking, and payments. Used no-code for admin and focused dev time on learner experience.',
        results: [
            { metric: 'Time to Launch', value: '8 weeks', description: 'From concept to live product' },
            { metric: 'Funding', value: '$1.5M', description: 'Seed round secured' },
            { metric: 'Early Users', value: '2,000', description: 'Beta users in first month' },
            { metric: 'Validation', value: '85%', description: 'User intent to pay' },
        ],
        techStack: ['Next.js', 'Supabase', 'Stripe', 'Mux Video', 'Vercel'],
        testimonial: {
            quote: 'We went from idea to funded startup in 3 months. The MVP approach was exactly what we needed.',
            author: 'Lisa Park',
            role: 'Co-founder, CourseCraft',
        },
        relatedCaseStudies: ['swiftdeliver-delivery'],
    },

    {
        slug: 'swiftdeliver-delivery',
        title: 'Logistics Delivery MVP',
        client: 'SwiftDeliver',
        industry: 'Logistics & Supply Chain',
        industrySlug: 'logistics',
        service: 'MVP Development',
        serviceSlug: 'mvp',
        thumbnail: '/images/case-studies/swiftdeliver-thumb.jpg',
        heroImage: '/images/case-studies/swiftdeliver-hero.jpg',
        duration: '8 weeks',
        year: '2024',
        summary: 'Created a last-mile delivery MVP that completed 10,000 deliveries in pilot and attracted partnership offers.',
        challenge: 'SwiftDeliver saw an opportunity in same-day delivery for local businesses. They needed an MVP to test operations and unit economics before scaling.',
        solution: 'We built a minimal platform with merchant dashboard, driver app, real-time tracking, and automated dispatch. Used gig drivers for the pilot to minimize fixed costs.',
        results: [
            { metric: 'Deliveries', value: '10,000', description: 'Completed in 2-month pilot' },
            { metric: 'Merchants', value: '50', description: 'Active merchant partners' },
            { metric: 'On-Time', value: '94%', description: 'Delivery success rate' },
            { metric: 'Partnerships', value: '3', description: 'Enterprise partnership offers' },
        ],
        techStack: ['Next.js', 'React Native', 'Firebase', 'Google Maps', 'Stripe', 'Twilio'],
        relatedCaseStudies: ['coursecraft-mvp'],
    },
];

// Helper functions
export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
    return caseStudies.find(cs => cs.slug === slug);
};

export const getCaseStudiesByService = (serviceSlug: string): CaseStudy[] => {
    return caseStudies.filter(cs => cs.serviceSlug === serviceSlug);
};

export const getCaseStudiesByIndustry = (industrySlug: string): CaseStudy[] => {
    return caseStudies.filter(cs => cs.industrySlug === industrySlug);
};

export const getRelatedCaseStudies = (slugs: string[]): CaseStudy[] => {
    return slugs.map(slug => getCaseStudyBySlug(slug)).filter(Boolean) as CaseStudy[];
};
