import type { User, Note } from './types';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Alex', avatarUrl: 'https://placehold.co/32x32.png' },
  { id: 'user-2', name: 'Sam', avatarUrl: 'https://placehold.co/32x32.png' },
  { id: 'user-3', name: 'Jamie', avatarUrl: 'https://placehold.co/32x32.png' },
];

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    author: mockUsers[0],
    content: 'Initial brainstorm for the Q3 campaign. Let\'s gather ideas on branding and key messaging. 🚀',
    position: { x: 150, y: 100 },
    size: { width: 280, height: 280 },
    rotation: -1.5,
    color: 'butter',
    tags: ['marketing', 'q3-campaign', 'brainstorm'],
    comments: [
      {
        id: 'comment-1',
        author: mockUsers[1],
        content: 'Great start! I think we should focus on a more youthful and energetic vibe.',
        createdAt: '2 hours ago',
        replies: [
          {
            id: 'comment-2',
            author: mockUsers[0],
            content: 'I agree! Maybe we can use some vibrant colors?',
            createdAt: '1 hour ago',
          },
        ],
      },
      {
        id: 'comment-3',
        author: mockUsers[2],
        content: 'What about a collaboration with an influencer?',
        createdAt: '30 minutes ago',
      },
    ],
    zIndex: 1,
  },
  {
    id: 'note-2',
    author: mockUsers[2],
    content: 'User flow for the new checkout process. Needs review from the design team.',
    position: { x: 550, y: 200 },
    size: { width: 280, height: 280 },
    rotation: 1,
    color: 'sky',
    tags: ['ux', 'design', 'checkout'],
    comments: [],
    zIndex: 2,
  },
  {
    id: 'note-3',
    author: mockUsers[1],
    content: 'Meeting notes from today\'s sync. Key takeaway: prioritize the mobile app performance improvements.',
    position: { x: 300, y: 450 },
    size: { width: 280, height: 280 },
    rotation: 0.5,
    color: 'mint',
    tags: ['meeting-notes', 'performance'],
    comments: [],
    zIndex: 3,
  },
];
