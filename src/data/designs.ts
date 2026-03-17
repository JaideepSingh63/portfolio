export interface DesignItem {
  id: string;
  title: string;
  category: 'Social Media' | 'Thumbnail' | 'Marketing Banner';
  tools: string[];
  colors: string[];
  description: string;
  imageUrl?: string;
  // Gradient as placeholder/fallback
  gradient: string;
}

export const designs: DesignItem[] = [
  {
    id: 'biryani-banner-ad',
    title: 'Biryani Feast Banner',
    category: 'Marketing Banner',
    tools: ['Photoshop', 'Food Photography'],
    colors: ['#D32F2F', '#FFB300', '#FFFFFF'],
    description: 'Vibrant food marketing banner designed for a premium biryani delivery service.',
    imageUrl: '/designs/biryani-banner.jpg',
    gradient: 'from-red-600/30 via-transparent to-yellow-600/30'
  },
  {
    id: 'waffle-world-social',
    title: 'Waffle World Social Post',
    category: 'Social Media',
    tools: ['Canva Pro', 'Illustrator'],
    colors: ['#6B5B95', '#FEB236', '#D64161'],
    description: 'Engaging social media post for "Waffle World" featuring high-contrast typography and product focus.',
    imageUrl: '/designs/waffle-world.jpg',
    gradient: 'from-purple-500/30 via-transparent to-orange-500/30'
  },
  {
    id: 'special-cake-promo',
    title: 'Special Cake Promotion',
    category: 'Social Media',
    tools: ['Figma', 'Photoshop'],
    colors: ['#008080', '#FFFFFF', '#000000'],
    description: 'Clean and elegant promotional graphic for a boutique cupcake shop.',
    imageUrl: '/designs/special-cake.jpg',
    gradient: 'from-teal-600/30 via-transparent to-gray-200/30'
  },
  {
    id: 'remake-media-banner',
    title: 'Remake Media Branding',
    category: 'Marketing Banner',
    tools: ['After Effects', 'Photoshop'],
    colors: ['#C62828', '#FFFFFF', '#000000'],
    description: 'Bold agency branding banner for "Remake Media" with a cinematic aesthetic.',
    imageUrl: '/designs/remake-media.jpg',
    gradient: 'from-red-800/30 via-transparent to-black/30'
  },
  {
    id: 'environment-study-thumb',
    title: 'Our Environment Study Guide',
    category: 'Thumbnail',
    tools: ['Canva', 'Illustrator'],
    colors: ['#2E7D32', '#C6FF00', '#FFFFFF'],
    description: 'Educational YouTube thumbnail designed for a science tutorial on the environment.',
    imageUrl: '/designs/environment-thumb.jpg',
    gradient: 'from-green-700/30 via-transparent to-lime-400/30'
  },
  {
    id: 'human-eye-tutorial-thumb',
    title: 'Human Eye Anatomy',
    category: 'Thumbnail',
    tools: ['Illustrator', 'Medical Illustration'],
    colors: ['#EF6C00', '#FFFFFF', '#000000'],
    description: 'High-impact educational thumbnail for a video explaining the anatomy of the human eye.',
    imageUrl: '/designs/human-eye-thumb.jpg',
    gradient: 'from-orange-600/30 via-transparent to-yellow-400/30'
  },
  {
    id: 'cr-goblinstein-thumb',
    title: 'Goblinstein Deck Guide',
    category: 'Thumbnail',
    tools: ['Photoshop', 'Clash Royale Assets'],
    colors: ['#4CAF50', '#8BC34A', '#1A1714'],
    description: 'High-energy gaming thumbnail for Goblinstein deck strategy, featuring custom character compositing.',
    imageUrl: '/designs/cr-goblinstein.jpg',
    gradient: 'from-green-600/30 via-transparent to-green-900/40'
  },
  {
    id: 'cr-elixir-golem-thumb',
    title: 'Evolved Elixir Golem',
    category: 'Thumbnail',
    tools: ['Photoshop', 'Digital Painting'],
    colors: ['#E91E63', '#9C27B0', '#FFFFFF'],
    description: 'Vibrant and eye-catching thumbnail design for the Elixir Golem evolution update.',
    imageUrl: '/designs/cr-elixir-golem.jpg',
    gradient: 'from-pink-500/30 via-transparent to-purple-600/30'
  },
  {
    id: 'cr-suspicious-bush-thumb',
    title: 'Suspicious Bush Strategy',
    category: 'Thumbnail',
    tools: ['Photoshop', 'Color Grading'],
    colors: ['#2E7D32', '#689F38', '#FFFFFF'],
    description: 'Creative thumbnail for the "Suspicious Bush" card release, focusing on stealth-themed visuals.',
    imageUrl: '/designs/cr-suspicious-bush.jpg',
    gradient: 'from-green-800/30 via-transparent to-lime-500/30'
  }
];
