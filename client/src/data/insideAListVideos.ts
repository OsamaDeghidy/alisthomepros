export type VideoCategory =
  | 'All Videos'
  | 'Getting Started'
  | 'Property Owners'
  | 'Home Pros'
  | 'Crew Members'
  | 'Specialists'
  | 'A-List Pulse'
  | 'Platform Tools'
  | 'Platform Updates'
  | 'Project Stories'
  | 'Professional Insights';

export type VideoRole = 'Property Owner' | 'Home Pro' | 'Crew Member' | 'Specialist';

export type VideoStatus = 'draft' | 'scheduled' | 'published';

export type VideoProvider = 'youtube' | 'vimeo' | 'mux' | 'cloudflare' | 'direct';

export interface InsideAListVideo {
  title: string;
  slug: string;
  description: string;
  categories: Exclude<VideoCategory, 'All Videos'>[];
  roles: VideoRole[];
  thumbnailUrl: string;
  status: VideoStatus;
  provider?: VideoProvider;
  videoUrl?: string;
  duration?: string;
  captionUrl?: string;
  transcript?: string;
  publishedDate?: string;
  sortOrder: number;
  featured: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  productVersionTag?: string;
  reviewDate?: string;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All Videos',
  'Getting Started',
  'Property Owners',
  'Home Pros',
  'Crew Members',
  'Specialists',
  'A-List Pulse',
  'Platform Tools',
  'Platform Updates',
  'Project Stories',
  'Professional Insights',
];

export interface RoleCard {
  role: VideoRole;
  description: string;
  ctaLabel: string;
  filterCategory: Exclude<VideoCategory, 'All Videos'>;
}

export const ROLE_LEARNING_CARDS: RoleCard[] = [
  {
    role: 'Property Owner',
    description:
      'Learn how to describe and post a project, explore professional profiles, communicate, compare responses and manage your project journey.',
    ctaLabel: 'Watch Property Owner Videos',
    filterCategory: 'Property Owners',
  },
  {
    role: 'Home Pro',
    description:
      'Learn how to create a company profile, manage credentials, discover project opportunities, connect with clients and build your team.',
    ctaLabel: 'Watch Home Pro Videos',
    filterCategory: 'Home Pros',
  },
  {
    role: 'Crew Member',
    description:
      'Learn how to build a crew profile, showcase skills, find appropriate work opportunities and communicate with Home Pros.',
    ctaLabel: 'Watch Crew Member Videos',
    filterCategory: 'Crew Members',
  },
  {
    role: 'Specialist',
    description:
      'Learn how Specialists support and guide users within their assigned scope, including company-affiliated Specialists and A-List assistance where offered.',
    ctaLabel: 'Watch Specialist Videos',
    filterCategory: 'Specialists',
  },
];

/**
 * Published public video catalog.
 * Only add entries with status: 'published' once the finished, approved video asset,
 * verified duration, thumbnail, captions, and CTA destination are ready.
 * Never add placeholder playable assets or fabricated durations/views.
 */
export const INSIDE_A_LIST_VIDEOS: InsideAListVideo[] = [
  {
    sortOrder: 1,
    featured: true,
    status: 'published',
    slug: 'welcome-to-a-list-home-pros',
    title: 'Welcome to A-List Home Pros',
    description:
      'Discover a better-connected approach to home improvement. Learn how A-List Home Pros brings property owners, Home Pros, Crew Members and Specialists together to connect around projects, professional services and business opportunities.',
    categories: ['Getting Started'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: 'https://img.youtube.com/vi/O6nErbNhKqg/hqdefault.jpg',
    provider: 'youtube',
    videoUrl: 'https://www.youtube-nocookie.com/embed/O6nErbNhKqg?rel=0&autoplay=1',
    duration: '',
    ctaLabel: 'Enter the App',
    ctaHref: 'https://app.alisthomepros.com/',
  },
  {
    sortOrder: 2,
    featured: false,
    status: 'published',
    slug: 'more-than-a-network-how-a-list-works',
    title: 'More Than a Network: How A-List Works',
    description:
      'Explore the A-List ecosystem and discover how each member plays a role in connecting projects, professionals and skilled workers.',
    categories: ['Getting Started'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: 'https://img.youtube.com/vi/7fFMHyLV8UE/hqdefault.jpg',
    provider: 'youtube',
    videoUrl: 'https://www.youtube-nocookie.com/embed/7fFMHyLV8UE?rel=0&autoplay=1',
    duration: '',
  },
  {
    sortOrder: 3,
    featured: false,
    status: 'published',
    slug: 'how-to-create-your-a-list-profile',
    title: 'How to Create Your A-List Profile',
    description:
      'Learn how to get started with A-List, select the appropriate account type and create a profile that reflects your needs, services or professional experience.',
    categories: ['Getting Started'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: 'https://img.youtube.com/vi/F9sL_pQ25Ro/hqdefault.jpg',
    provider: 'youtube',
    videoUrl: 'https://www.youtube-nocookie.com/embed/F9sL_pQ25Ro?rel=0&autoplay=1',
    duration: '',
  },
  {
    sortOrder: 4,
    featured: false,
    status: 'draft',
    slug: 'verification-and-the-a-list-standard',
    title: 'Verification and the A-List Standard',
    description:
      'Understand the importance of accurate profiles, professional credentials, accountability and verification within the A-List community.',
    categories: ['Getting Started'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: '/images/videos/verification-and-the-a-list-standard.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/verification-and-the-a-list-standard.vtt',
    ctaLabel: 'View Verification Standards',
    ctaHref: '/verification',
  },
  {
    sortOrder: 5,
    featured: false,
    status: 'published',
    slug: 'how-to-post-your-project',
    title: 'How to Post Your Project',
    description:
      'Learn how to turn your home improvement ideas into project opportunities by providing a clear description, desired timeline, location and estimated budget.',
    categories: ['Property Owners'],
    roles: ['Property Owner'],
    thumbnailUrl: 'https://img.youtube.com/vi/sc3Zilg096A/hqdefault.jpg',
    provider: 'youtube',
    videoUrl: 'https://www.youtube-nocookie.com/embed/sc3Zilg096A?rel=0&autoplay=1',
    duration: '',
    ctaLabel: 'Post Your Project',
    ctaHref: '/start-your-project',
  },
  {
    sortOrder: 6,
    featured: false,
    status: 'draft',
    slug: 'how-to-connect-with-a-home-pro',
    title: 'How to Connect with a Home Pro',
    description:
      'Discover how to explore professionals, review profiles, communicate your project requirements and compare responses to make an informed decision.',
    categories: ['Property Owners'],
    roles: ['Property Owner'],
    thumbnailUrl: '/images/videos/how-to-connect-with-a-home-pro.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/how-to-connect-with-a-home-pro.vtt',
    ctaLabel: 'Post Your Project',
    ctaHref: '/start-your-project',
  },
  {
    sortOrder: 7,
    featured: false,
    status: 'draft',
    slug: 'how-to-request-specialist-assistance',
    title: 'How to Request Specialist Assistance',
    description:
      'Need help getting started? Discover how Specialist assistance can help you understand your project needs, navigate the platform and determine your next steps.',
    categories: ['Property Owners'],
    roles: ['Property Owner'],
    thumbnailUrl: '/images/videos/how-to-request-specialist-assistance.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/how-to-request-specialist-assistance.vtt',
    ctaLabel: 'Contact Support',
    ctaHref: '/contact',
  },
  {
    sortOrder: 8,
    featured: false,
    status: 'published',
    slug: 'how-home-pros-use-a-list',
    title: 'How Home Pros Use A-List',
    description:
      'Discover how contractors and home service businesses can showcase their services, explore project opportunities, establish professional connections and grow their business network through A-List.',
    categories: ['Home Pros'],
    roles: ['Home Pro'],
    thumbnailUrl: 'https://img.youtube.com/vi/qt-4TI1uLeI/hqdefault.jpg',
    provider: 'youtube',
    videoUrl: 'https://www.youtube-nocookie.com/embed/qt-4TI1uLeI?rel=0&autoplay=1',
    duration: '',
    ctaLabel: 'Enter the App',
    ctaHref: 'https://app.alisthomepros.com/',
  },
  {
    sortOrder: 9,
    featured: false,
    status: 'draft',
    slug: 'how-to-join-a-list-as-a-crew-member',
    title: 'How to Join A-List as a Crew Member',
    description:
      'Learn how to showcase your trade skills, highlight your professional experience and connect with Home Pros seeking qualified workers for suitable project opportunities.',
    categories: ['Crew Members'],
    roles: ['Crew Member'],
    thumbnailUrl: '/images/videos/how-to-join-a-list-as-a-crew-member.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/how-to-join-a-list-as-a-crew-member.vtt',
    ctaLabel: 'Enter the App',
    ctaHref: 'https://app.alisthomepros.com/',
  },
  {
    sortOrder: 10,
    featured: false,
    status: 'draft',
    slug: 'what-is-a-specialist',
    title: 'What Is a Specialist?',
    description:
      'Explore the Specialist role and discover how company-affiliated representatives and A-List-appointed Specialists can support customer communication, project guidance and professional connections.',
    categories: ['Specialists'],
    roles: ['Specialist'],
    thumbnailUrl: '/images/videos/what-is-a-specialist.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/what-is-a-specialist.vtt',
  },
  {
    sortOrder: 11,
    featured: false,
    status: 'draft',
    slug: 'inside-a-list-pulse',
    title: 'Inside A-List Pulse',
    description:
      'Discover the purpose of A-List Pulse, an opportunity notification system designed to help eligible members stay informed about relevant projects and connections within the A-List ecosystem.',
    categories: ['A-List Pulse'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: '/images/videos/inside-a-list-pulse.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/inside-a-list-pulse.vtt',
  },
  {
    sortOrder: 12,
    featured: false,
    status: 'draft',
    slug: 'understanding-the-a-list-project-map',
    title: 'Understanding the A-List Project Map',
    description:
      'Learn how location-based project discovery helps members explore nearby opportunities, identify relevant professionals and make connections within their service areas.',
    categories: ['Platform Tools'],
    roles: ['Property Owner', 'Home Pro', 'Crew Member', 'Specialist'],
    thumbnailUrl: '/images/videos/understanding-the-a-list-project-map.jpg',
    provider: 'direct',
    videoUrl: '',
    duration: '',
    captionUrl: '/videos/captions/understanding-the-a-list-project-map.vtt',
  },
];

export function getPublishedVideos(): InsideAListVideo[] {
  return INSIDE_A_LIST_VIDEOS
    .filter((video) => video.status === 'published' && Boolean(video.videoUrl))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedVideo(): InsideAListVideo | undefined {
  return getPublishedVideos().find((video) => video.featured);
}
