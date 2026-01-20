export interface Message {
  id: number;
  date: string;
  content: string;
  isBirthday?: boolean;
}

export const messages: Message[] = [
  {
    id: 1,
    date: "2024.03.15",
    content: "第一次见到你的时候，我就知道，你会是我生命中最特别的人。",
  },
  {
    id: 2,
    date: "2024.06.20",
    content: "和你在一起的每一天，都是我最期待的礼物。",
  },
  {
    id: 3,
    date: "2024.09.15",
    content: "你的笑容是我见过最美的风景，胜过世间所有的山川湖海。",
  },
  {
    id: 4,
    date: "2025.01.01",
    content: "新的一年，我最大的愿望就是继续陪在你身边。",
  },
  {
    id: 5,
    date: "2025.06.18",
    content: "谢谢你选择了我，让我成为世界上最幸福的人。",
  },
  {
    id: 6,
    date: "2026.02.26",
    content: "生日快乐，我最爱的小文！愿你的每一天都充满阳光和快乐。",
    isBirthday: true,
  },
];

export const futureWishes = [
  { icon: "✈️", text: "一起去看世界的每一个角落" },
  { icon: "🏠", text: "拥有一个属于我们的温馨小窝" },
  { icon: "🏖️", text: "在海边看日出日落" },
  { icon: "🐱", text: "养一只可爱的小猫咪" },
  { icon: "📸", text: "记录我们的每一个珍贵瞬间" },
  { icon: "👨‍👩‍👧", text: "建立我们自己的小家庭" },
];

export const surpriseContent = {
  title: "亲爱的小文",
  paragraphs: [
    "在这个特别的日子里，",
    "我想对你说...",
  ],
  highlights: [
    "你是我生命中最美好的遇见，",
    "感谢你让我的每一天都充满意义。",
  ],
  closing: [
    "未来的每一个生日，",
    "我都想陪你一起度过。",
  ],
  signature: "永远爱你的 Joseph",
};
