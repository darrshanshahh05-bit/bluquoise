// Tech Stack Configuration with logos/icons and brand colors

export interface TechConfig {
    name: string;
    color: string;          // Brand color
    bgColor: string;        // Light background color
    icon?: string;          // Optional icon identifier
    category: 'language' | 'framework' | 'database' | 'cloud' | 'tool' | 'methodology';
}

// Tech stack with brand colors and categorization
export const techStackConfig: Record<string, TechConfig> = {
    // Languages & Frameworks
    'Python': {
        name: 'Python',
        color: '#3776AB',
        bgColor: 'rgba(55, 118, 171, 0.1)',
        category: 'language'
    },
    'JavaScript': {
        name: 'JavaScript',
        color: '#F7DF1E',
        bgColor: 'rgba(247, 223, 30, 0.15)',
        category: 'language'
    },
    'TypeScript': {
        name: 'TypeScript',
        color: '#3178C6',
        bgColor: 'rgba(49, 120, 198, 0.1)',
        category: 'language'
    },
    'React': {
        name: 'React',
        color: '#61DAFB',
        bgColor: 'rgba(97, 218, 251, 0.1)',
        category: 'framework'
    },
    'React Native': {
        name: 'React Native',
        color: '#61DAFB',
        bgColor: 'rgba(97, 218, 251, 0.1)',
        category: 'framework'
    },
    'Next.js': {
        name: 'Next.js',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'framework'
    },
    'Node.js': {
        name: 'Node.js',
        color: '#339933',
        bgColor: 'rgba(51, 153, 51, 0.1)',
        category: 'framework'
    },
    'FastAPI': {
        name: 'FastAPI',
        color: '#009688',
        bgColor: 'rgba(0, 150, 136, 0.1)',
        category: 'framework'
    },
    'Redux': {
        name: 'Redux',
        color: '#764ABC',
        bgColor: 'rgba(118, 74, 188, 0.1)',
        category: 'framework'
    },
    'GraphQL': {
        name: 'GraphQL',
        color: '#E535AB',
        bgColor: 'rgba(229, 53, 171, 0.1)',
        category: 'framework'
    },

    // AI & ML
    'PyTorch': {
        name: 'PyTorch',
        color: '#EE4C2C',
        bgColor: 'rgba(238, 76, 44, 0.1)',
        category: 'framework'
    },
    'TensorFlow': {
        name: 'TensorFlow',
        color: '#FF6F00',
        bgColor: 'rgba(255, 111, 0, 0.1)',
        category: 'framework'
    },
    'GPT-4': {
        name: 'GPT-4',
        color: '#412991',
        bgColor: 'rgba(65, 41, 145, 0.1)',
        category: 'tool'
    },
    'OpenAI GPT-4': {
        name: 'OpenAI GPT-4',
        color: '#412991',
        bgColor: 'rgba(65, 41, 145, 0.1)',
        category: 'tool'
    },
    'Claude': {
        name: 'Claude',
        color: '#CC785C',
        bgColor: 'rgba(204, 120, 92, 0.1)',
        category: 'tool'
    },
    'LLaMA': {
        name: 'LLaMA',
        color: '#0467DF',
        bgColor: 'rgba(4, 103, 223, 0.1)',
        category: 'tool'
    },
    'Mistral': {
        name: 'Mistral',
        color: '#F54A00',
        bgColor: 'rgba(245, 74, 0, 0.1)',
        category: 'tool'
    },
    'LangChain': {
        name: 'LangChain',
        color: '#1C3C3C',
        bgColor: 'rgba(28, 60, 60, 0.1)',
        category: 'framework'
    },
    'LlamaIndex': {
        name: 'LlamaIndex',
        color: '#7C3AED',
        bgColor: 'rgba(124, 58, 237, 0.1)',
        category: 'framework'
    },
    'Pinecone': {
        name: 'Pinecone',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'database'
    },
    'Weaviate': {
        name: 'Weaviate',
        color: '#01CC88',
        bgColor: 'rgba(1, 204, 136, 0.1)',
        category: 'database'
    },
    'ChromaDB': {
        name: 'ChromaDB',
        color: '#FF6B6B',
        bgColor: 'rgba(255, 107, 107, 0.1)',
        category: 'database'
    },
    'HuggingFace': {
        name: 'HuggingFace',
        color: '#FFD21E',
        bgColor: 'rgba(255, 210, 30, 0.15)',
        category: 'tool'
    },
    'Modal': {
        name: 'Modal',
        color: '#00DC82',
        bgColor: 'rgba(0, 220, 130, 0.1)',
        category: 'cloud'
    },
    'Replicate': {
        name: 'Replicate',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'cloud'
    },
    'Weights & Biases': {
        name: 'Weights & Biases',
        color: '#FFBE00',
        bgColor: 'rgba(255, 190, 0, 0.15)',
        category: 'tool'
    },
    'AWS Bedrock': {
        name: 'AWS Bedrock',
        color: '#FF9900',
        bgColor: 'rgba(255, 153, 0, 0.1)',
        category: 'cloud'
    },
    'Azure OpenAI': {
        name: 'Azure OpenAI',
        color: '#0078D4',
        bgColor: 'rgba(0, 120, 212, 0.1)',
        category: 'cloud'
    },
    'Google OR-Tools': {
        name: 'Google OR-Tools',
        color: '#4285F4',
        bgColor: 'rgba(66, 133, 244, 0.1)',
        category: 'tool'
    },
    'Docker': {
        name: 'Docker',
        color: '#2496ED',
        bgColor: 'rgba(36, 150, 237, 0.1)',
        category: 'tool'
    },
    'Kubernetes': {
        name: 'Kubernetes',
        color: '#326CE5',
        bgColor: 'rgba(50, 108, 229, 0.1)',
        category: 'cloud'
    },
    'Swift': {
        name: 'Swift',
        color: '#FA7343',
        bgColor: 'rgba(250, 115, 67, 0.1)',
        category: 'language'
    },
    'Kotlin': {
        name: 'Kotlin',
        color: '#7F52FF',
        bgColor: 'rgba(127, 82, 255, 0.1)',
        category: 'language'
    },
    'Flutter': {
        name: 'Flutter',
        color: '#02569B',
        bgColor: 'rgba(2, 86, 155, 0.1)',
        category: 'framework'
    },
    'Expo': {
        name: 'Expo',
        color: '#000020',
        bgColor: 'rgba(0, 0, 32, 0.08)',
        category: 'framework'
    },
    'App Store': {
        name: 'App Store',
        color: '#0D96F6',
        bgColor: 'rgba(13, 150, 246, 0.1)',
        category: 'tool'
    },
    'Google Play': {
        name: 'Google Play',
        color: '#34A853',
        bgColor: 'rgba(52, 168, 83, 0.1)',
        category: 'tool'
    },
    'Tailwind CSS': {
        name: 'Tailwind CSS',
        color: '#06B6D4',
        bgColor: 'rgba(6, 182, 212, 0.1)',
        category: 'framework'
    },
    'Express': {
        name: 'Express',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'framework'
    },
    'NestJS': {
        name: 'NestJS',
        color: '#E0234E',
        bgColor: 'rgba(224, 35, 78, 0.1)',
        category: 'framework'
    },
    'Prisma': {
        name: 'Prisma',
        color: '#2D3748',
        bgColor: 'rgba(45, 55, 72, 0.1)',
        category: 'tool'
    },
    'Auth0': {
        name: 'Auth0',
        color: '#EB5424',
        bgColor: 'rgba(235, 84, 36, 0.1)',
        category: 'tool'
    },
    'CI/CD': {
        name: 'CI/CD',
        color: '#4CAF50',
        bgColor: 'rgba(76, 175, 80, 0.1)',
        category: 'tool'
    },
    'GitHub Actions': {
        name: 'GitHub Actions',
        color: '#2088FF',
        bgColor: 'rgba(32, 136, 255, 0.1)',
        category: 'tool'
    },
    'Jira': {
        name: 'Jira',
        color: '#0052CC',
        bgColor: 'rgba(0, 82, 204, 0.1)',
        category: 'tool'
    },
    'Sprint Planning': {
        name: 'Sprint Planning',
        color: '#00875A',
        bgColor: 'rgba(0, 135, 90, 0.1)',
        category: 'methodology'
    },
    'User Stories': {
        name: 'User Stories',
        color: '#5243AA',
        bgColor: 'rgba(82, 67, 170, 0.1)',
        category: 'methodology'
    },
    'PRD Writing': {
        name: 'PRD Writing',
        color: '#FF5630',
        bgColor: 'rgba(255, 86, 48, 0.1)',
        category: 'methodology'
    },
    'Notion': {
        name: 'Notion',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'tool'
    },
    'Miro': {
        name: 'Miro',
        color: '#FFD02F',
        bgColor: 'rgba(255, 208, 47, 0.15)',
        category: 'tool'
    },
    'Adobe XD': {
        name: 'Adobe XD',
        color: '#FF61F6',
        bgColor: 'rgba(255, 97, 246, 0.1)',
        category: 'tool'
    },
    'Sketch': {
        name: 'Sketch',
        color: '#F7B500',
        bgColor: 'rgba(247, 181, 0, 0.15)',
        category: 'tool'
    },
    'Framer': {
        name: 'Framer',
        color: '#0055FF',
        bgColor: 'rgba(0, 85, 255, 0.1)',
        category: 'tool'
    },
    'Prototyping': {
        name: 'Prototyping',
        color: '#9C27B0',
        bgColor: 'rgba(156, 39, 176, 0.1)',
        category: 'methodology'
    },
    'Wireframing': {
        name: 'Wireframing',
        color: '#607D8B',
        bgColor: 'rgba(96, 125, 139, 0.1)',
        category: 'methodology'
    },
    'User Research': {
        name: 'User Research',
        color: '#00BCD4',
        bgColor: 'rgba(0, 188, 212, 0.1)',
        category: 'methodology'
    },
    'Usability Testing': {
        name: 'Usability Testing',
        color: '#8BC34A',
        bgColor: 'rgba(139, 195, 74, 0.1)',
        category: 'methodology'
    },

    // Databases
    'PostgreSQL': {
        name: 'PostgreSQL',
        color: '#336791',
        bgColor: 'rgba(51, 103, 145, 0.1)',
        category: 'database'
    },
    'MongoDB': {
        name: 'MongoDB',
        color: '#47A248',
        bgColor: 'rgba(71, 162, 72, 0.1)',
        category: 'database'
    },
    'Redis': {
        name: 'Redis',
        color: '#DC382D',
        bgColor: 'rgba(220, 56, 45, 0.1)',
        category: 'database'
    },
    'BigQuery': {
        name: 'BigQuery',
        color: '#4285F4',
        bgColor: 'rgba(66, 133, 244, 0.1)',
        category: 'database'
    },
    'Elasticsearch': {
        name: 'Elasticsearch',
        color: '#005571',
        bgColor: 'rgba(0, 85, 113, 0.1)',
        category: 'database'
    },
    'Realm DB': {
        name: 'Realm DB',
        color: '#39477F',
        bgColor: 'rgba(57, 71, 127, 0.1)',
        category: 'database'
    },
    'Supabase': {
        name: 'Supabase',
        color: '#3ECF8E',
        bgColor: 'rgba(62, 207, 142, 0.1)',
        category: 'database'
    },

    // Cloud & Infrastructure
    'AWS': {
        name: 'AWS',
        color: '#FF9900',
        bgColor: 'rgba(255, 153, 0, 0.1)',
        category: 'cloud'
    },
    'AWS SageMaker': {
        name: 'AWS SageMaker',
        color: '#FF9900',
        bgColor: 'rgba(255, 153, 0, 0.1)',
        category: 'cloud'
    },
    'HIPAA Cloud': {
        name: 'HIPAA Cloud',
        color: '#2E7D32',
        bgColor: 'rgba(46, 125, 50, 0.1)',
        category: 'cloud'
    },
    'Firebase': {
        name: 'Firebase',
        color: '#FFCA28',
        bgColor: 'rgba(255, 202, 40, 0.15)',
        category: 'cloud'
    },
    'Vercel': {
        name: 'Vercel',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'cloud'
    },
    'Google Maps': {
        name: 'Google Maps',
        color: '#4285F4',
        bgColor: 'rgba(66, 133, 244, 0.1)',
        category: 'cloud'
    },
    'Google Maps SDK': {
        name: 'Google Maps SDK',
        color: '#4285F4',
        bgColor: 'rgba(66, 133, 244, 0.1)',
        category: 'cloud'
    },
    'MapBox': {
        name: 'MapBox',
        color: '#4264FB',
        bgColor: 'rgba(66, 100, 251, 0.1)',
        category: 'cloud'
    },
    'Mapbox': {
        name: 'Mapbox',
        color: '#4264FB',
        bgColor: 'rgba(66, 100, 251, 0.1)',
        category: 'cloud'
    },

    // Tools & Services
    'Kafka': {
        name: 'Kafka',
        color: '#231F20',
        bgColor: 'rgba(35, 31, 32, 0.1)',
        category: 'tool'
    },
    'Socket.io': {
        name: 'Socket.io',
        color: '#010101',
        bgColor: 'rgba(1, 1, 1, 0.08)',
        category: 'tool'
    },
    'Stripe': {
        name: 'Stripe',
        color: '#635BFF',
        bgColor: 'rgba(99, 91, 255, 0.1)',
        category: 'tool'
    },
    'Stripe Connect': {
        name: 'Stripe Connect',
        color: '#635BFF',
        bgColor: 'rgba(99, 91, 255, 0.1)',
        category: 'tool'
    },
    'Twilio': {
        name: 'Twilio',
        color: '#F22F46',
        bgColor: 'rgba(242, 47, 70, 0.1)',
        category: 'tool'
    },
    'WebRTC': {
        name: 'WebRTC',
        color: '#333333',
        bgColor: 'rgba(51, 51, 51, 0.1)',
        category: 'tool'
    },
    'Algolia': {
        name: 'Algolia',
        color: '#5468FF',
        bgColor: 'rgba(84, 104, 255, 0.1)',
        category: 'tool'
    },
    'RevenueCat': {
        name: 'RevenueCat',
        color: '#FF6244',
        bgColor: 'rgba(255, 98, 68, 0.1)',
        category: 'tool'
    },
    'MixPanel': {
        name: 'MixPanel',
        color: '#7856FF',
        bgColor: 'rgba(120, 86, 255, 0.1)',
        category: 'tool'
    },
    'Klaviyo': {
        name: 'Klaviyo',
        color: '#00B67A',
        bgColor: 'rgba(0, 182, 122, 0.1)',
        category: 'tool'
    },
    'Mux Video': {
        name: 'Mux Video',
        color: '#FA50B5',
        bgColor: 'rgba(250, 80, 181, 0.1)',
        category: 'tool'
    },
    'Cal.com': {
        name: 'Cal.com',
        color: '#292929',
        bgColor: 'rgba(41, 41, 41, 0.1)',
        category: 'tool'
    },

    // Mobile & AR
    'ARKit': {
        name: 'ARKit',
        color: '#000000',
        bgColor: 'rgba(0, 0, 0, 0.08)',
        category: 'framework'
    },
    'ARCore': {
        name: 'ARCore',
        color: '#4285F4',
        bgColor: 'rgba(66, 133, 244, 0.1)',
        category: 'framework'
    },
    'Lottie': {
        name: 'Lottie',
        color: '#00DED2',
        bgColor: 'rgba(0, 222, 210, 0.1)',
        category: 'tool'
    },
    'Lottie Animations': {
        name: 'Lottie Animations',
        color: '#00DED2',
        bgColor: 'rgba(0, 222, 210, 0.1)',
        category: 'tool'
    },

    // Design Tools
    'Figma': {
        name: 'Figma',
        color: '#F24E1E',
        bgColor: 'rgba(242, 78, 30, 0.1)',
        category: 'tool'
    },
    'Hotjar': {
        name: 'Hotjar',
        color: '#FF3C00',
        bgColor: 'rgba(255, 60, 0, 0.1)',
        category: 'tool'
    },
    'UserTesting': {
        name: 'UserTesting',
        color: '#02B585',
        bgColor: 'rgba(2, 181, 133, 0.1)',
        category: 'tool'
    },
    'Maze': {
        name: 'Maze',
        color: '#6366F1',
        bgColor: 'rgba(99, 102, 241, 0.1)',
        category: 'tool'
    },
    'Principle': {
        name: 'Principle',
        color: '#8B50FF',
        bgColor: 'rgba(139, 80, 255, 0.1)',
        category: 'tool'
    },
    'Storybook': {
        name: 'Storybook',
        color: '#FF4785',
        bgColor: 'rgba(255, 71, 133, 0.1)',
        category: 'tool'
    },
    'Design System': {
        name: 'Design System',
        color: '#9333EA',
        bgColor: 'rgba(147, 51, 234, 0.1)',
        category: 'tool'
    },
    'Axe': {
        name: 'Axe',
        color: '#243B3A',
        bgColor: 'rgba(36, 59, 58, 0.1)',
        category: 'tool'
    },
    'WCAG Audit': {
        name: 'WCAG Audit',
        color: '#005A9C',
        bgColor: 'rgba(0, 90, 156, 0.1)',
        category: 'tool'
    },
    'A/B Testing': {
        name: 'A/B Testing',
        color: '#22C55E',
        bgColor: 'rgba(34, 197, 94, 0.1)',
        category: 'tool'
    },
    'Accessibility Audit': {
        name: 'Accessibility Audit',
        color: '#005A9C',
        bgColor: 'rgba(0, 90, 156, 0.1)',
        category: 'tool'
    },

    // Shopify & CMS
    'Shopify': {
        name: 'Shopify',
        color: '#96BF48',
        bgColor: 'rgba(150, 191, 72, 0.1)',
        category: 'tool'
    },
    'Sanity CMS': {
        name: 'Sanity CMS',
        color: '#F03E2F',
        bgColor: 'rgba(240, 62, 47, 0.1)',
        category: 'tool'
    },

    // Strategy & Methodology
    'Market Research': {
        name: 'Market Research',
        color: '#0891B2',
        bgColor: 'rgba(8, 145, 178, 0.1)',
        category: 'methodology'
    },
    'User Interviews': {
        name: 'User Interviews',
        color: '#7C3AED',
        bgColor: 'rgba(124, 58, 237, 0.1)',
        category: 'methodology'
    },
    'Competitive Analysis': {
        name: 'Competitive Analysis',
        color: '#DC2626',
        bgColor: 'rgba(220, 38, 38, 0.1)',
        category: 'methodology'
    },
    'Roadmapping': {
        name: 'Roadmapping',
        color: '#2563EB',
        bgColor: 'rgba(37, 99, 235, 0.1)',
        category: 'methodology'
    },
    'OKRs': {
        name: 'OKRs',
        color: '#EA580C',
        bgColor: 'rgba(234, 88, 12, 0.1)',
        category: 'methodology'
    },
    'Pricing Strategy': {
        name: 'Pricing Strategy',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.1)',
        category: 'methodology'
    },
    'GTM Planning': {
        name: 'GTM Planning',
        color: '#4F46E5',
        bgColor: 'rgba(79, 70, 229, 0.1)',
        category: 'methodology'
    },
    'Subscription Modeling': {
        name: 'Subscription Modeling',
        color: '#DB2777',
        bgColor: 'rgba(219, 39, 119, 0.1)',
        category: 'methodology'
    },
    'Analytics': {
        name: 'Analytics',
        color: '#0284C7',
        bgColor: 'rgba(2, 132, 199, 0.1)',
        category: 'methodology'
    },
    'Buyer Research': {
        name: 'Buyer Research',
        color: '#7C3AED',
        bgColor: 'rgba(124, 58, 237, 0.1)',
        category: 'methodology'
    },
    'Positioning': {
        name: 'Positioning',
        color: '#C026D3',
        bgColor: 'rgba(192, 38, 211, 0.1)',
        category: 'methodology'
    },
    'Sales Strategy': {
        name: 'Sales Strategy',
        color: '#16A34A',
        bgColor: 'rgba(22, 163, 74, 0.1)',
        category: 'methodology'
    },
    'Partnership Development': {
        name: 'Partnership Development',
        color: '#0D9488',
        bgColor: 'rgba(13, 148, 136, 0.1)',
        category: 'methodology'
    },
    'Pricing': {
        name: 'Pricing',
        color: '#059669',
        bgColor: 'rgba(5, 150, 105, 0.1)',
        category: 'methodology'
    },
    'Digital Assessment': {
        name: 'Digital Assessment',
        color: '#6366F1',
        bgColor: 'rgba(99, 102, 241, 0.1)',
        category: 'methodology'
    },
    'Technology Roadmap': {
        name: 'Technology Roadmap',
        color: '#2563EB',
        bgColor: 'rgba(37, 99, 235, 0.1)',
        category: 'methodology'
    },
    'Change Management': {
        name: 'Change Management',
        color: '#DC2626',
        bgColor: 'rgba(220, 38, 38, 0.1)',
        category: 'methodology'
    },
    'ROI Analysis': {
        name: 'ROI Analysis',
        color: '#16A34A',
        bgColor: 'rgba(22, 163, 74, 0.1)',
        category: 'methodology'
    },
    'Vendor Selection': {
        name: 'Vendor Selection',
        color: '#7C3AED',
        bgColor: 'rgba(124, 58, 237, 0.1)',
        category: 'methodology'
    },
};

// Helper to get tech config with fallback
export const getTechConfig = (techName: string): TechConfig => {
    return techStackConfig[techName] || {
        name: techName,
        color: '#6B7280',  // Gray fallback
        bgColor: 'rgba(107, 114, 128, 0.1)',
        category: 'tool'
    };
};
