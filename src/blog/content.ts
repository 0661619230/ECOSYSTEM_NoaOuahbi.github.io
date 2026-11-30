export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export const SITE = {
  name: "Noa's Little World",
  eyebrow: 'SMALL IDEAS, BIG CURIOSITY',
  heroTitle: 'Stories for curious days.',
  introduction: 'Gentle ideas for noticing, making, and learning together.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  {
    slug: 'everyday-wonder',
    title: 'Everyday wonder',
    description: 'Small, low-pressure ways to turn an ordinary moment into a chance to notice and explore.',
  },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'the-ten-minute-wonder-walk',
    title: 'The ten-minute wonder walk',
    summary: 'A simple family activity for slowing down, observing carefully, and letting children lead with questions.',
    category: 'everyday-wonder',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['family activity', 'observation', 'outdoors'],
    sections: [
      {
        heading: 'Start with one invitation',
        paragraphs: [
          'A walk does not need a destination or a checklist to become memorable. Invite everyone to find one detail they had not noticed before: a pattern in a leaf, a reflection in a window, or the way a shadow changes near a wall. The invitation is deliberately open. There is no correct discovery to find.',
          'Let the child choose the pace and the detail. Adults can model curiosity by describing what they see without immediately explaining it. “Those marks make a branching shape” leaves room for more thinking than “That is just a tree.”',
        ],
      },
      {
        heading: 'Make noticing easier than collecting',
        paragraphs: [
          'A pocket notebook or a quick sketch can help preserve an observation without bringing anything home. Ask what the detail reminds them of, what they wonder about, or how it might look at another time of day. A phone camera is optional; the point is attention, not producing a perfect record.',
          'If the walk is indoors or the weather is unwelcoming, the same activity works from a window, along a hallway, or while waiting for a meal. Choose a small area and look for changes in light, sound, texture, or movement.',
        ],
      },
      {
        heading: 'Finish with a question, not a quiz',
        paragraphs: [
          'At the end, each person can share one observation and one question they want to carry forward. There is no need to research every question right away. Leaving one unanswered can make the next walk feel like a continuation rather than a lesson that has to be completed.',
          'The useful outcome is not a list of facts. It is the habit of looking again, listening to one another, and treating everyday surroundings as worthy of attention.',
        ],
      },
    ],
  },
];
