
export interface Video {
  id: string;
  videoId: string; // The real YouTube video ID
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  postedAt: string;
  duration: string;
  category: string;
  description: string;
}

export interface Channel {
  id: string;
  name: string;
  avatar: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  subscriptions: Channel[];
  history: Video[];
}

export enum Category {
  ALL = 'الكل',
  MUSIC = 'موسيقى',
  GAMING = 'ألعاب',
  NEWS = 'أخبار',
  TECH = 'تكنولوجيا',
  COOKING = 'طبخ',
  EDUCATION = 'تعليم',
  SPORTS = 'رياضة'
}
