// Tech Icon Mapping using react-icons
import {
    SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiNodedotjs,
    SiPytorch, SiTensorflow, SiOpenai, SiDocker, SiKubernetes,
    SiPostgresql, SiMongodb, SiRedis, SiElasticsearch, SiSupabase, SiFirebase,
    SiAmazon, SiGooglecloud, SiVercel, SiStripe, SiTwilio, SiAlgolia,
    SiFigma, SiAdobexd, SiSketch, SiFramer, SiMiro, SiNotion, SiJira, SiStorybook,
    SiSwift, SiKotlin, SiFlutter, SiExpo, SiGraphql, SiRedux, SiTailwindcss,
    SiFastapi, SiNestjs, SiAuth0, SiPrisma, SiGithubactions, SiShopify, SiApache,
    SiGoogleanalytics, SiHotjar
} from 'react-icons/si';
import { FaDatabase, FaCode, FaCloud, FaTools, FaLightbulb, FaMobile } from 'react-icons/fa';
import type { IconType } from 'react-icons';

// Map tech names to their icons
const techIconMap: Record<string, IconType> = {
    // Languages
    'Python': SiPython,
    'JavaScript': SiJavascript,
    'TypeScript': SiTypescript,
    'Swift': SiSwift,
    'Kotlin': SiKotlin,

    // Frameworks
    'React': SiReact,
    'React Native': SiReact,
    'Next.js': SiNextdotjs,
    'Node.js': SiNodedotjs,
    'FastAPI': SiFastapi,
    'NestJS': SiNestjs,
    'Flutter': SiFlutter,
    'Expo': SiExpo,
    'Redux': SiRedux,
    'GraphQL': SiGraphql,
    'Tailwind CSS': SiTailwindcss,

    // AI & ML
    'PyTorch': SiPytorch,
    'TensorFlow': SiTensorflow,
    'GPT-4': SiOpenai,
    'OpenAI GPT-4': SiOpenai,
    'OpenAI': SiOpenai,

    // Databases
    'PostgreSQL': SiPostgresql,
    'MongoDB': SiMongodb,
    'Redis': SiRedis,
    'Elasticsearch': SiElasticsearch,
    'Supabase': SiSupabase,
    'Firebase': SiFirebase,

    // Cloud
    'AWS': SiAmazon,
    'AWS SageMaker': SiAmazon,
    'AWS Bedrock': SiAmazon,
    'HIPAA Cloud': SiAmazon,
    'Google Cloud': SiGooglecloud,
    'Google Maps': SiGooglecloud,
    'Google Maps SDK': SiGooglecloud,
    'Vercel': SiVercel,

    // DevOps
    'Docker': SiDocker,
    'Kubernetes': SiKubernetes,
    'GitHub Actions': SiGithubactions,

    // Tools & Services
    'Stripe': SiStripe,
    'Stripe Connect': SiStripe,
    'Twilio': SiTwilio,
    'Algolia': SiAlgolia,
    'Auth0': SiAuth0,
    'Prisma': SiPrisma,
    'Shopify': SiShopify,
    'Kafka': SiApache,
    'Analytics': SiGoogleanalytics,
    'Hotjar': SiHotjar,

    // Design
    'Figma': SiFigma,
    'Adobe XD': SiAdobexd,
    'Sketch': SiSketch,
    'Framer': SiFramer,
    'Miro': SiMiro,
    'Notion': SiNotion,
    'Jira': SiJira,
    'Storybook': SiStorybook,
};

// Fallback icons by category
const categoryFallbackIcons: Record<string, IconType> = {
    'language': FaCode,
    'framework': FaCode,
    'database': FaDatabase,
    'cloud': FaCloud,
    'tool': FaTools,
    'methodology': FaLightbulb,
    'mobile': FaMobile,
};

export const getTechIcon = (techName: string, category?: string): IconType => {
    if (techIconMap[techName]) {
        return techIconMap[techName];
    }
    // Return fallback based on category
    if (category && categoryFallbackIcons[category]) {
        return categoryFallbackIcons[category];
    }
    return FaTools; // Default fallback
};
