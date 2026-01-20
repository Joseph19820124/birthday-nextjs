export interface Photo {
  id: number;
  date: string;
  caption: string;
  src: string;
}

export const photos: Photo[] = [
  {
    id: 1,
    date: "2024.03.15",
    caption: "我们的第一次约会",
    src: "https://picsum.photos/400/300?random=1",
  },
  {
    id: 2,
    date: "2024.05.20",
    caption: "一起看的第一场电影",
    src: "https://picsum.photos/400/300?random=2",
  },
  {
    id: 3,
    date: "2024.07.08",
    caption: "海边的夏天",
    src: "https://picsum.photos/400/300?random=3",
  },
  {
    id: 4,
    date: "2024.09.12",
    caption: "你的生日派对",
    src: "https://picsum.photos/400/300?random=4",
  },
  {
    id: 5,
    date: "2024.11.25",
    caption: "第一次一起旅行",
    src: "https://picsum.photos/400/300?random=5",
  },
  {
    id: 6,
    date: "2024.12.31",
    caption: "跨年夜的烟花",
    src: "https://picsum.photos/400/300?random=6",
  },
  {
    id: 7,
    date: "2025.02.14",
    caption: "情人节惊喜",
    src: "https://picsum.photos/400/300?random=7",
  },
  {
    id: 8,
    date: "2025.06.18",
    caption: "山顶的日落",
    src: "https://picsum.photos/400/300?random=8",
  },
  {
    id: 9,
    date: "2025.08.22",
    caption: "周年纪念日",
    src: "https://picsum.photos/400/300?random=9",
  },
  {
    id: 10,
    date: "2025.10.05",
    caption: "秋天的枫叶",
    src: "https://picsum.photos/400/300?random=10",
  },
  {
    id: 11,
    date: "2025.12.25",
    caption: "圣诞节的礼物",
    src: "https://picsum.photos/400/300?random=11",
  },
  {
    id: 12,
    date: "2026.01.01",
    caption: "新年的第一天",
    src: "https://picsum.photos/400/300?random=12",
  },
];
