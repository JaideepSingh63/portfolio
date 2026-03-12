export interface InteractionData {
  id: string;
  contentType: 'Reel' | 'Post';
  actionType: 'View' | 'Like';
  count: number;
  traitCorrelation: string;
}

export interface PersonalityTrait {
  trait: string;
  score: number;
  description: string;
}

export const instagramActivity = [
  { id: '1', contentType: 'Reel', actionType: 'View', count: 450, traitCorrelation: 'Openness' },
  { id: '2', contentType: 'Reel', actionType: 'Like', count: 120, traitCorrelation: 'Extraversion' },
  { id: '3', contentType: 'Post', actionType: 'View', count: 310, traitCorrelation: 'Conscientiousness' },
  { id: '4', contentType: 'Post', actionType: 'Like', count: 85, traitCorrelation: 'Agreeableness' },
  { id: '5', contentType: 'Reel', actionType: 'Comment', count: 20, traitCorrelation: 'Neuroticism' },
];

export const personalityTraits: PersonalityTrait[] = [
  { trait: 'Openness', score: 85, description: 'High preference for variety and intellectual curiosity' },
  { trait: 'Conscientiousness', score: 72, description: 'Tendency to be organized and dependable' },
  { trait: 'Extraversion', score: 64, description: 'Energy, positive emotions, and sociability' },
  { trait: 'Agreeableness', score: 78, description: 'Tendency to be compassionate and cooperative' },
  { trait: 'Neuroticism', score: 42, description: 'Degree of emotional stability and impulse control' },
];
