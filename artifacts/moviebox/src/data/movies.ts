export type BadgeType = '新上线' | '独播' | '广告' | '豆瓣' | 'SVIP' | '热度榜' | '限免中' | '点播结合' | '学习时刻';

export interface Badge {
  type: BadgeType;
  label: string;
  score?: string;
}

export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  topLeftBadge?: Badge;
  topRightBadge?: Badge;
  bottomText?: string;
}

export interface HeroSlide {
  id: number;
  title: string;
  tags: string[];
  cast: string;
  backdropGradient: string;
  glowColor?: string;
  isNew?: boolean;
  newLabel?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: '九门',
    tags: ['独播', '电视剧', '更新至4集'],
    cast: '陈伟霆 陈瑶瑾 | 张启山与吴老狗联手，携雷仙姑与九门诸人共赴追谜局，于重重危机中揭开封秘辛。',
    backdropGradient: 'linear-gradient(145deg, #050d1a 0%, #0c1f3a 35%, #071528 60%, #030810 100%)',
    glowColor: 'rgba(20,60,120,0.55)',
    isNew: true,
    newLabel: '新上线',
  },
  {
    id: 2,
    title: '长月烬明',
    tags: ['独播', '电视剧', '更新至24集'],
    cast: '罗云熙 白鹿 | 双生花间，命运交织，一段跨越生死的虐恋缓缓展开。',
    backdropGradient: 'linear-gradient(145deg, #0e0518 0%, #200a38 35%, #160622 60%, #060010 100%)',
    glowColor: 'rgba(80,20,140,0.5)',
    isNew: true,
    newLabel: '新上线',
  },
  {
    id: 3,
    title: '神圣契约',
    tags: ['独播', '电视剧', '更新至16集'],
    cast: '肖战 王楚然 | 天命之人，守护苍生，在乱世中完成一段神与人的契约。',
    backdropGradient: 'linear-gradient(145deg, #060e08 0%, #0f2014 35%, #081508 60%, #030a03 100%)',
    glowColor: 'rgba(20,80,30,0.5)',
    isNew: false,
  },
];

export const featuredRow: Movie[] = [
  {
    id: 1,
    title: '九门',
    posterUrl: 'https://picsum.photos/seed/jiumen2/200/300',
    topLeftBadge: { type: '新上线', label: '新上线\nNEW' },
    topRightBadge: { type: '独播', label: '独播' },
    bottomText: '剧·更新至4集',
  },
  {
    id: 2,
    title: '三国传说',
    posterUrl: 'https://picsum.photos/seed/sanguo2/200/300',
    topLeftBadge: { type: '广告', label: '广告' },
    bottomText: '剧·36集全',
  },
  {
    id: 3,
    title: '纪伯莱顿意而中哟',
    posterUrl: 'https://picsum.photos/seed/jibole2/200/300',
    topLeftBadge: { type: '豆瓣', label: '豆瓣 7.49' },
    topRightBadge: { type: '独播', label: '独播' },
    bottomText: '剧·36集全',
  },
  {
    id: 4,
    title: '神圣契约',
    posterUrl: 'https://picsum.photos/seed/shensheng2/200/300',
    topLeftBadge: { type: '独播', label: '独播' },
    bottomText: '剧·更新至18集',
  },
  {
    id: 5,
    title: '李约视战高潮度',
    posterUrl: 'https://picsum.photos/seed/liyue2/200/300',
    topLeftBadge: { type: 'SVIP', label: 'SVIP' },
    topRightBadge: { type: '热度榜', label: '热度榜\nTOP' },
    bottomText: '综·更新至07-24期',
  },
  {
    id: 6,
    title: '恢复记忆漫漫幻号',
    posterUrl: 'https://picsum.photos/seed/huifu2/200/300',
    topLeftBadge: { type: '豆瓣', label: '豆瓣' },
    topRightBadge: { type: '限免中', label: '限免中' },
    bottomText: '剧·更新至07-26期',
  },
  {
    id: 7,
    title: '蜀拼鱼战奋斗强军',
    posterUrl: 'https://picsum.photos/seed/shuping2/200/300',
    topLeftBadge: { type: '豆瓣', label: '豆瓣' },
    bottomText: '纪·更新至07-30期',
  },
  {
    id: 8,
    title: '刘胜',
    posterUrl: 'https://picsum.photos/seed/liusheng2/200/300',
    topLeftBadge: { type: '新上线', label: '新上线\nNEW' },
    bottomText: '剧·更新至07-30期',
  },
  {
    id: 9,
    title: '学习时刻',
    posterUrl: 'https://picsum.photos/seed/xuexi2/200/300',
    topLeftBadge: { type: '学习时刻', label: '学习时刻' },
    bottomText: '综·每周更新',
  },
];

export const recommendedRow: Movie[] = [
  {
    id: 101,
    title: '桃花盛开的地方',
    posterUrl: 'https://picsum.photos/seed/taohua2/200/300',
    topLeftBadge: { type: '限免中', label: '限免中' },
    bottomText: '剧·40集全',
  },
  {
    id: 102,
    title: '花间令',
    posterUrl: 'https://picsum.photos/seed/huajian2/200/300',
    topLeftBadge: { type: '热度榜', label: '热度榜\nTOP' },
    bottomText: '剧·36集全',
  },
  {
    id: 103,
    title: '点播合集',
    posterUrl: 'https://picsum.photos/seed/dianbohj2/200/300',
    topLeftBadge: { type: '点播结合', label: '点播结合' },
    bottomText: '综·更新至32期',
  },
  {
    id: 104,
    title: '云之羽',
    posterUrl: 'https://picsum.photos/seed/yunzhi2/200/300',
    topLeftBadge: { type: '新上线', label: '新上线\nNEW' },
    bottomText: '剧·更新至8集',
  },
  {
    id: 105,
    title: '独家记忆',
    posterUrl: 'https://picsum.photos/seed/dujia2/200/300',
    topLeftBadge: { type: '独播', label: '独播' },
    bottomText: '剧·更新至20集',
  },
  {
    id: 106,
    title: '星落凝成糖',
    posterUrl: 'https://picsum.photos/seed/xingluo2/200/300',
    topLeftBadge: { type: '新上线', label: '新上线\nNEW' },
    bottomText: '剧·更新至12集',
  },
  {
    id: 107,
    title: '东八区的先生们',
    posterUrl: 'https://picsum.photos/seed/dongba2/200/300',
    topLeftBadge: { type: '热度榜', label: '热度榜\nTOP' },
    bottomText: '剧·30集全',
  },
  {
    id: 108,
    title: '我的人间烟火',
    posterUrl: 'https://picsum.photos/seed/wode2/200/300',
    topLeftBadge: { type: '限免中', label: '限免中' },
    bottomText: '剧·更新至16集',
  },
  {
    id: 109,
    title: '玉骨遥',
    posterUrl: 'https://picsum.photos/seed/yuguyao2/200/300',
    topLeftBadge: { type: '热度榜', label: '热度榜\nTOP' },
    bottomText: '剧·36集全',
  },
  {
    id: 110,
    title: '长相思',
    posterUrl: 'https://picsum.photos/seed/changxiang2/200/300',
    topLeftBadge: { type: '限免中', label: '限免中' },
    bottomText: '剧·更新至24集',
  },
];
