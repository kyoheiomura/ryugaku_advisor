import letteringData from "./lettering.json";

export type Category = "高校留学" | "大学・大学院" | "語学留学" | "ワーホリ" | "親子・ジュニア";

export const CATEGORIES: Category[] = ["高校留学", "大学・大学院", "語学留学", "ワーホリ", "親子・ジュニア"];

/** 絞り込みのチェックボックスに出す名前 */
export const CATEGORY_LABEL: Record<Category, string> = {
  高校留学: "高校留学",
  "大学・大学院": "大学・大学院留学",
  語学留学: "語学留学",
  ワーホリ: "ワーキングホリデー",
  "親子・ジュニア": "親子・ジュニア留学",
};

/** カード写真の左上に載せる丸いバッジの文字（2行まで） */
export const CATEGORY_BADGE: Record<Category, string[]> = {
  高校留学: ["高校", "留学"],
  "大学・大学院": ["大学・", "大学院"],
  語学留学: ["語学", "留学"],
  ワーホリ: ["ワーホリ"],
  "親子・ジュニア": ["親子・", "ジュニア"],
};

/** 絞り込みに使う、得意な国・地域 */
export const COUNTRIES = [
  { value: "us", label: "アメリカ" },
  { value: "ca", label: "カナダ" },
  { value: "uk", label: "イギリス" },
  { value: "au", label: "オーストラリア" },
  { value: "nz", label: "ニュージーランド" },
] as const;
export type Country = (typeof COUNTRIES)[number]["value"];

type Block = { title: string[]; body: string[] };

/** ヒーローの書き文字（筆ペンの画像）。split は2行を分ける斜め線の位置（左端・右端の高さ %） */
export type Lettering = {
  src: string;
  width: number;
  height: number;
  split: [number, number];
};

/** 個人ページの「詳しく見る」を開いたときに出す中身 */
export type Detail = {
  interview: { q: string; a: string }[];
  timeline: { year: string; title: string; text: string }[];
  strengths: { name: string; meta: string; text: string }[];
  promises: { title: string; text: string }[];
  vision: { title: string; text: string }[];
};

export type Advisor = {
  id: string;
  name: string;
  romaji: string;
  category: Category;
  /** プロフィールカードのバッジ */
  badge: string;
  /** 主な資格 */
  cert: string;
  countries: Country[];
  years: number;
  /** 拠点（都道府県） */
  region: string;
  /** 得意な国・地域（表示用） */
  destinations: string;
  /** 相談方法 */
  consult: string;
  image: string;
  imagePosition?: string;
  heroImage: string;
  cardCatch: string[];
  /** カードに添える一言の説明 */
  cardNote: string;
  heroCatch: string[];
  lettering: Lettering;
  heroSub: string;
  /** 01 の見出し */
  aboutTitle: string[];
  about: string[];
  tags: string[];
  quote: string[];
  quoteNote: string[];
  /** 写真カードに手書きで添えるひとこと */
  note: string[];
  story: Block;
  strength: Block;
  support: Block;
  future: Block;
  licenses: string[];
  fields: string[];
  detail: Detail;
};

type Seed = Pick<
  Advisor,
  | "id"
  | "name"
  | "romaji"
  | "category"
  | "cert"
  | "countries"
  | "years"
  | "region"
  | "destinations"
  | "consult"
  | "cardCatch"
  | "cardNote"
  | "heroCatch"
  | "heroSub"
  | "quote"
  | "note"
  | "tags"
  | "licenses"
  | "fields"
> &
  Partial<Advisor>;

/**
 * 書き文字（public/images/lettering-<id>.webp）の大きさと、2行の分割線。
 * heroCatch の文言を変えたら画像を作り直し、scripts/build-images.py を実行すると
 * lettering.json が更新される（元画像は design/lettering/）。
 */
const LETTERING = letteringData as unknown as Record<string, Omit<Lettering, "src">>;

export const topLettering: Lettering = { src: "/images/lettering-top.webp", ...LETTERING.top };
export const searchLettering: Lettering = { src: "/images/lettering-search.webp", ...LETTERING.search };

const THIS_YEAR = 2026;

/** 開いたときの中身（いまは仮の内容。取材後に一人ずつ差し替える） */
function makeDetail(s: Seed, san: string): Detail {
  const start = THIS_YEAR - s.years;
  const mid = start + Math.round(s.years / 3);
  const lead = start + Math.round((s.years * 2) / 3);
  return {
    interview: [
      {
        q: "この仕事を続けてこられた理由は？",
        a: `帰国した人が「行ってよかった」と報告に来てくれる瞬間があるからです。${s.years}年続けてきても、出発の日に空港で見送るときの気持ちは変わりません。`,
      },
      {
        q: "相談のとき、いちばん大切にしていることは？",
        a: "「どこへ行くか」より先に「なぜ行きたいのか」を聞くことです。目的がはっきりすれば、国も学校も期間も、自然と絞れていきます。",
      },
      {
        q: "留学を考えている方に伝えたいことは？",
        a: `${s.fields[0]}をはじめ、まだ漠然とした段階の相談こそ歓迎です。費用や語学力に不安がある方ほど、早めに話を聞かせてください。`,
      },
    ],
    timeline: [
      {
        year: `${start}年`,
        title: "留学アドバイザーの道へ",
        text: "留学カウンセラーとしてキャリアをスタート。先輩の面談に同席しながら、ヒアリングと学校選びの基本を身につける。",
      },
      {
        year: `${mid}年`,
        title: `${s.cert}を取得`,
        text: `${s.fields[0]}の相談を任されるように。提案の幅と、手続きの知識が大きく伸びた時期。`,
      },
      {
        year: `${lead}年`,
        title: "指名で相談が届く存在に",
        text: `${s.fields[1]}など、難しいケースを担当。卒業生やご家族の紹介で相談が届くようになる。`,
      },
      {
        year: "現在",
        title: "次の世代を育てる立場に",
        text: `${s.region}を拠点に、日々の面談と若手アドバイザーの育成の両方に力を注いでいる。`,
      },
    ],
    strengths: s.fields.map((f, i) => ({
      name: `${f}のサポート`,
      meta: `${s.destinations}｜${s.consult}`,
      text: [
        "本人の目的と性格に合う学校を、現地の最新情報をもとに一緒に絞り込む。",
        "出願書類・ビザ・滞在先の手配まで、スケジュールを逆算して抜けなく進める。",
        "出発後も定期的に連絡を取り、困りごとは現地スタッフと連携して解決する。",
      ][i % 3],
    })),
    promises: [
      {
        title: "できないことは、できないと言う",
        text: "費用や合格の見込みは、良い面も厳しい面も正直に伝える。",
      },
      {
        title: "ご家族とも、必ず話す",
        text: "本人だけで決めない。送り出す側の不安にも、時間をかけて向き合う。",
      },
      {
        title: "出発後も、連絡を絶やさない",
        text: "渡航して終わりにしない。現地での様子を、定期的に確かめる。",
      },
    ],
    vision: [
      {
        title: "経験を次の世代へ",
        text: `${san}が相談の現場で学んできたことを、若手が使える形で伝えていく。`,
      },
      {
        title: "選ばれるアドバイザーであり続ける",
        text: "各国の制度や学校の変化を追い続け、確かな情報で留学を支える。",
      },
    ],
  };
}

function make(s: Seed): Advisor {
  const family = s.name.split(" ")[0];
  const san = `${family}さん`;
  return {
    badge: `${s.category}アドバイザー`,
    image: `/images/portrait-${s.id}.webp`,
    heroImage: `/images/hero-${s.id}.webp`,
    aboutTitle: ["一人ひとりの挑戦を支える、", "頼れるアドバイザー。"],
    about: [
      `${CATEGORY_LABEL[s.category]}のアドバイザーとして、${s.years}年にわたり\n留学生を送り出してきた${san}。`,
      "学校選びから手続き、出発後のフォローまで妥協せず、\n本人とご家族に真摯に向き合う姿勢で、\n多くの信頼を集めてきました。",
    ],
    quoteNote: [`そう語る${san}に、仕事への想いや、`, "日々大切にしていることについて伺いました。"],
    story: {
      title: ["自分の留学が、原点。", "あの日の不安が、今につながる。"],
      body: ["学生時代の留学を経て、留学アドバイザーの道へ。", `一人ひとりと向き合いながら、経験を積み重ねてきた${san}。`, "その歩みを振り返ります。"],
    },
    strength: {
      title: ["どんな希望にも、誠実に。", "そして、現実的に。"],
      body: ["費用や語学力、その先の進路まで踏まえたうえで、", "本人が納得できるプランづくりを何よりも大切にしています。"],
    },
    support: {
      title: ["出発の日まで、一人にしない。", "それが、ご家族への約束。"],
      body: ["本人はもちろん、送り出すご家族の不安にも、", "一つひとつ答えていく。", "それが、アドバイザーの役目だと思っています。"],
    },
    future: {
      title: ["もっと多くの人に、", "世界への扉を届けたい。"],
      body: ["これからも一人ひとりの挑戦に寄り添い、", "より確かな留学サポートを目指していきます。"],
    },
    lettering: { src: `/images/lettering-${s.id}.webp`, ...LETTERING[s.id] },
    detail: makeDetail(s, san),
    ...s,
  };
}

export const advisors: Advisor[] = [
  make({
    id: "fujii",
    name: "藤井 真理子",
    romaji: "Mariko Fujii",
    category: "高校留学",
    cert: "JAOS認定留学カウンセラー",
    countries: ["us", "ca"],
    years: 16,
    region: "東京都",
    destinations: "アメリカ・カナダ",
    consult: "対面・オンライン",
    cardCatch: ["送り出すのは、", "未来への一歩。"],
    cardNote: "高校留学の準備から現地でのサポートまで、安心の体制で伴走します。",
    heroCatch: ["送り出すのは、", "未来への一歩。"],
    heroSub: "その先にある、一人ひとりの成長を信じたい。",
    aboutTitle: ["留学の最前線を支える、", "頼れるアドバイザー。"],
    about: [
      "これまで600人以上の高校生を海外へ送り出してきた\nベテランアドバイザーの藤井さん。",
      "学校選びはもちろん、出発前の不安から\n帰国後の進路まで寄り添う姿勢で、\n多くのご家族から信頼を集めています。",
    ],
    tags: ["高校留学", "ボーディングスクール", "進路相談"],
    quote: ["「留学は、", "人生の選択肢を増やすこと。」"],
    note: ["送り出す日が、", "いちばん好きだから。"],
    licenses: ["JAOS認定留学カウンセラー", "RCA海外留学アドバイザー", "実用英語技能検定 1級", "国家資格キャリアコンサルタント"],
    fields: ["正規高校留学", "ボーディングスクール", "帰国後の進路"],
  }),
  make({
    id: "okada",
    name: "岡田 翔太",
    romaji: "Shota Okada",
    category: "大学・大学院",
    cert: "RCA海外留学アドバイザー",
    countries: ["uk", "us"],
    years: 12,
    region: "大阪府",
    destinations: "イギリス・アメリカ",
    consult: "対面・オンライン",
    cardCatch: ["行きたい大学へ、", "最短の道を描く。"],
    cardNote: "進学の目標設定から出願、奨学金の相談まで、戦略的にサポートします。",
    heroCatch: ["行きたい大学へ、", "最短の道を描く。"],
    heroSub: "出願の一行まで、一緒に考え抜きたい。",
    tags: ["海外大学進学", "大学院留学", "出願エッセイ", "奨学金"],
    quote: ["「合格はゴールじゃない。", "そこで何を学ぶか、です。」"],
    note: ["合格の知らせが、", "何よりうれしいから。"],
    licenses: ["RCA海外留学アドバイザー", "IELTS 8.0", "英国大学院 修士課程修了（教育学）"],
    fields: ["海外大学進学", "大学院出願", "奨学金対策"],
    strength: {
      title: ["出願は、", "準備で決まる。"],
      body: ["成績、エッセイ、推薦状、締め切り。出願までの段取りに、", "誰よりも時間をかけています。"],
    },
  }),
  make({
    id: "nishimura",
    name: "西村 彩",
    romaji: "Aya Nishimura",
    category: "語学留学",
    cert: "JAOS認定留学カウンセラー",
    countries: ["au", "ca"],
    years: 8,
    region: "福岡県",
    destinations: "オーストラリア・カナダ",
    consult: "対面・オンライン",
    cardCatch: ["話せる自分に、", "会いに行こう。"],
    cardNote: "語学力アップの目標に合わせて、学校選びから滞在まで丁寧にご提案します。",
    heroCatch: ["話せる自分に、", "会いに行こう。"],
    heroSub: "最初の一言が出るまで、となりで背中を押したい。",
    tags: ["語学留学", "短期留学", "社会人留学", "英語学習"],
    quote: ["「英語が苦手な人ほど、", "留学に向いています。」"],
    note: ["「話せた！」の一言が、", "聞きたいから。"],
    licenses: ["JAOS認定留学カウンセラー", "TOEIC L&R 945点", "TESOL（英語教授法）修了"],
    fields: ["短期語学留学", "社会人の学び直し", "語学学校選び"],
  }),
  make({
    id: "hayashi",
    name: "林 健太郎",
    romaji: "Kentaro Hayashi",
    category: "ワーホリ",
    cert: "RCA海外留学アドバイザー",
    countries: ["au", "nz", "ca"],
    years: 10,
    region: "神奈川県",
    destinations: "オーストラリア・NZ・カナダ",
    consult: "オンライン中心",
    cardCatch: ["迷ったら、", "海を渡ればいい。"],
    cardNote: "ワーキングホリデーの手続きや仕事探しまで、現地での充実した経験を支えます。",
    heroCatch: ["迷ったら、", "海を渡ればいい。"],
    heroSub: "働く、学ぶ、暮らす。その全部が、あなたの力になる。",
    tags: ["ワーキングホリデー", "現地就労", "キャリア相談", "渡航準備"],
    quote: ["「一年で、", "人は驚くほど変わります。」"],
    note: ["帰ってきた顔を見るのが、", "楽しみだから。"],
    licenses: ["RCA海外留学アドバイザー", "総合旅行業務取扱管理者", "国家資格キャリアコンサルタント"],
    fields: ["ワーキングホリデー", "現地での仕事探し", "帰国後のキャリア"],
  }),
  make({
    id: "morita",
    name: "森田 由美",
    romaji: "Yumi Morita",
    category: "親子・ジュニア",
    cert: "JAOS認定留学カウンセラー",
    countries: ["nz", "au", "us"],
    years: 20,
    region: "愛知県",
    destinations: "ニュージーランド・オーストラリア",
    consult: "対面・オンライン",
    cardCatch: ["親子の挑戦に、", "いちばん近くで。"],
    cardNote: "親子・ジュニア留学の目的や不安に寄り添い、安心できるプランをご提案します。",
    heroCatch: ["親子の挑戦に、", "いちばん近くで。"],
    heroSub: "20年分の出会いが、提案の拠りどころ。",
    tags: ["親子留学", "ジュニア留学", "サマースクール", "若手育成"],
    quote: ["「子どもの一歩は、", "家族みんなの一歩です。」"],
    note: ["親子の笑顔が、", "この仕事の原動力だから。"],
    licenses: ["JAOS認定留学カウンセラー", "RCA海外留学アドバイザー", "小学校教諭一種免許状"],
    fields: ["親子留学", "サマースクール", "ジュニアキャンプ"],
  }),
  make({
    id: "kimura",
    name: "木村 大地",
    romaji: "Daichi Kimura",
    category: "高校留学",
    cert: "RCA海外留学アドバイザー",
    countries: ["nz", "ca"],
    years: 6,
    region: "北海道",
    destinations: "ニュージーランド・カナダ",
    consult: "オンライン中心",
    cardCatch: ["不安の数だけ、", "準備ができる。"],
    cardNote: "留学前の不安を一つひとつ整理し、安心して出発できるようサポートします。",
    heroCatch: ["不安の数だけ、", "準備ができる。"],
    heroSub: "自分も悩んだから、同じ目線で話せる。",
    tags: ["高校留学", "交換留学", "オンライン相談", "英語学習"],
    quote: ["「不安があるのは、", "本気で考えている証拠です。」"],
    note: ["あの日の自分を、", "応援したいから。"],
    licenses: ["RCA海外留学アドバイザー", "実用英語技能検定 準1級", "ニュージーランド現地高校 卒業"],
    fields: ["交換留学", "公立高校留学", "出発前の英語準備"],
  }),
];

export function getAdvisor(id: string) {
  return advisors.find((p) => p.id === id);
}
