import { UserProfile, Match } from '../types';

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'u1',
    name: '林依依',
    age: 20,
    university: '复旦大学',
    major: '汉语言文学',
    bio: '喜欢在光草看书，周末会去探店。想找个一起自习的饭搭子！📚☕️',
    interests: ['阅读', '咖啡探店', '摄影', '民谣'],
    photos: ['https://picsum.photos/400/600?random=1', 'https://picsum.photos/400/600?random=11'],
    isVerified: true,
    mbti: 'INFP'
  },
  {
    id: 'u2',
    name: '张伟',
    age: 21,
    university: '上海交通大学',
    major: '计算机科学',
    bio: '白天写代码，晚上吉他手。寻找能听懂我冷笑话的人。🎸💻',
    interests: ['编程', '吉他', '篮球', '科幻电影'],
    photos: ['https://picsum.photos/400/600?random=2', 'https://picsum.photos/400/600?random=12'],
    isVerified: true,
    mbti: 'ENTP'
  },
  {
    id: 'u3',
    name: '陈雨薇',
    age: 19,
    university: '同济大学',
    major: '建筑设计',
    bio: '熬夜画图是常态，希望能遇到一起看展的小伙伴。🎨🏛️',
    interests: ['设计', '看展', '旅行', '手账'],
    photos: ['https://picsum.photos/400/600?random=3', 'https://picsum.photos/400/600?random=13'],
    isVerified: true,
    mbti: 'ISFJ'
  },
  {
    id: 'u4',
    name: '李浩然',
    age: 22,
    university: '浙江大学',
    major: '金融学',
    bio: '健身房常驻选手，正在准备CFA。不不仅要搞钱，也要搞好身体。💪📈',
    interests: ['健身', '投资', '游泳', '美剧'],
    photos: ['https://picsum.photos/400/600?random=4', 'https://picsum.photos/400/600?random=14'],
    isVerified: false,
    mbti: 'ESTJ'
  },
  {
    id: 'u5',
    name: 'Sofia',
    age: 20,
    university: '纽约大学上海',
    major: 'Interactive Media',
    bio: 'Digital artist & cat lover. Let\'s explore the city! 🐱✨',
    interests: ['Digital Art', 'Cats', 'Techno', 'Spicy Food'],
    photos: ['https://picsum.photos/400/600?random=5', 'https://picsum.photos/400/600?random=15'],
    isVerified: true,
    mbti: 'ENFP'
  }
];

export const CURRENT_USER: UserProfile = {
  id: 'me',
  name: 'Alex',
  age: 21,
  university: 'Unknown Uni',
  major: 'Undeclared',
  bio: 'Just joined! Looking for cool people.',
  interests: ['Music', 'Tech'],
  photos: ['https://picsum.photos/400/600?random=99'],
  isVerified: true,
  mbti: 'ISTP'
};

export const INITIAL_MATCHES: Match[] = [
  {
    id: 'm1',
    userId: 'u2',
    matchedAt: new Date(),
    lastMessage: '哈哈，那个bug确实很搞人心态',
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 1,
    user: MOCK_USERS[1]
  }
];