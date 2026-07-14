import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Bot,
  Camera,
  GraduationCap,
  Repeat,
  ArrowRight,
  Star,
  ShieldCheck,
  Wand2,
} from "lucide-react";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import longBefore from "@/assets/faces/long_Before.asset.json";
import longAfter from "@/assets/faces/long_after.asset.json";
import roundBefore from "@/assets/faces/round_before.asset.json";
import roundAfter from "@/assets/faces/round_after.asset.json";
import squareBefore from "@/assets/faces/square_before.asset.json";
import squareAfter from "@/assets/faces/square_after.asset.json";
import triangleBefore from "@/assets/faces/triangle_before.asset.json";
import triangleAfter from "@/assets/faces/triangle_after.asset.json";


export const Route = createFileRoute("/")({
  component: Landing,
});

type FaceKey = "긴얼굴" | "각진형" | "둥근형" | "역삼각형" | "다이아몬드형";


type Tip = { emoji: string; title: string; desc: string };
type FaceInfo = {
  label: string;
  headline: string;
  feature: string;
  before: string;
  after: string;
  tips: Tip[];
};

const faceData: Record<FaceKey, FaceInfo> = {
  긴얼굴: {
    label: "긴얼굴",
    headline: "⭐ 세로로 긴 얼굴을 가로로 넓혀 보완해요",
    feature: "얼굴 세로폭이 가로폭보다 긺",
    before: longBefore.url,
    after: longAfter.url,
    tips: [
      { emoji: "🎨", title: "쉐딩 & 하이라이트", desc: "이마 헤어라인과 턱 끝을 쉐딩으로 눌러 세로 길이를 짧게 보이게 하고, 광대 옆쪽에 하이라이트를 살짝 넣어 가로 볼륨을 살려주세요." },
      { emoji: "🌸", title: "블러셔", desc: "볼 중앙에서 관자놀이 방향으로 '가로'로 넓게 펴 발라 시선을 좌우로 분산시키세요. 세로로 길게 바르면 얼굴이 더 길어 보여요." },
      { emoji: "👁️", title: "눈 & 눈썹", desc: "일자형 눈썹으로 가로 라인을 강조하고, 애교살을 살짝 그려 눈 밑 볼륨을 채워주세요." },
      { emoji: "💋", title: "립", desc: "인커브 립보다는 도톰한 아웃커브로 그려 하관에 볼륨감을 더하는 것이 좋아요." },
    ],
  },
  각진형: {
    label: "각진형",
    headline: "⭐ 각진 턱선을 부드럽게 풀어주는 게 핵심이에요",
    feature: "턱선이 각지고 옆 광대가 도드라짐",
    before: squareBefore.url,
    after: squareAfter.url,
    tips: [
      { emoji: "🎨", title: "쉐딩 & 하이라이트", desc: "튀어나온 광대와 각진 턱 모서리에 쉐딩을 넣어 부드럽게 깎고, T존과 눈 밑 삼각존에 하이라이트로 입체감을 더하세요." },
      { emoji: "🌸", title: "블러셔", desc: "애플존(웃을 때 볼록해지는 지점)에 둥글게 톡톡 얹어 얼굴 전체에 부드러운 곡선 느낌을 주세요." },
      { emoji: "👁️", title: "눈 & 눈썹", desc: "각진 눈썹은 피하고 완만한 둥근 일자 눈썹으로 그려주세요. 눈꼬리 쉐도우는 아래로 살짝 처지듯 그리면 인상이 부드러워져요." },
      { emoji: "💋", title: "립", desc: "립 라인 모서리를 살짝 둥글게 마감해 얼굴 전체 인상을 부드럽게 만드세요." },
    ],
  },
  둥근형: {
    label: "둥근형",
    headline: "⭐ 얼굴에 세로 라인을 만들어 갸름해 보이게 해요",
    feature: "가로폭이 넓고 얼굴 곡선이 부드러움",
    before: roundBefore.url,
    after: roundAfter.url,
    tips: [
      { emoji: "🎨", title: "쉐딩 & 하이라이트", desc: "얼굴 외곽(관자놀이-광대-턱선)을 따라 쉐딩으로 감싸고, 콧대와 이마 중앙, 턱 중앙에 세로 하이라이트를 넣어 얼굴을 길어 보이게 하세요." },
      { emoji: "🌸", title: "블러셔", desc: "볼 안쪽에서 관자놀이 방향으로 '사선'으로 얇게 펴 발라 얼굴을 갸름해 보이게 연출하세요." },
      { emoji: "👁️", title: "눈 & 눈썹", desc: "부드러운 아치형 눈썹으로 세로 흐름을 만들고, 눈꼬리를 살짝 길게 빼는 아이라인으로 눈매를 시원하게 표현하세요." },
      { emoji: "💋", title: "립", desc: "인커브(안쪽으로 살짝 오목한) 립 라인으로 그리면 얼굴이 더 갸름해 보여요." },
    ],
  },
  역삼각형: {
    label: "역삼각형",
    headline: "⭐ 하관의 볼륨감을 주는 것이 중요합니다!",
    feature: "관자놀이가 넓고 턱 끝이 뾰족함",
    before: triangleBefore.url,
    after: triangleAfter.url,
    tips: [
      { emoji: "🎨", title: "쉐딩 & 하이라이트", desc: "넓은 이마 양옆과 관자놀이를 쉐딩으로 좁히고, 뾰족한 턱 끝에는 밝은 컨실러/하이라이트를 얹어 하관에 볼륨을 주세요." },
      { emoji: "🌸", title: "블러셔", desc: "볼 중앙에서 귀 방향으로 '가로'로 넓게 퍼뜨리세요. 너무 높게 바르면 오히려 이마가 강조되니 눈 아래 라인을 유지하세요." },
      { emoji: "👁️", title: "눈 & 눈썹", desc: "곡선적인 아치형 눈썹으로 이마의 각을 부드럽게 풀고, 눈 앞머리와 언더에 음영을 주어 시선을 중앙으로 모아주세요." },
      { emoji: "💋", title: "립", desc: "도톰한 아웃커브 립으로 하관에 볼륨을 채워주면 얼굴형 균형이 잡혀요." },
    ],
  },
  다이아몬드형: {
    label: "다이아형",
    headline: "⭐ 좁은 이마·턱은 살리고 광대는 눌러 균형 잡아요",
    feature: "광대가 가장 넓고 이마와 턱이 좁음",
    before: squareBefore.url,
    after: squareAfter.url,
    tips: [
      { emoji: "🎨", title: "쉐딩 & 하이라이트", desc: "가장 돌출된 광대 주변에 중간 톤 쉐딩을 얇게 얹어 눌러주고, 좁은 이마 중앙과 턱 끝에는 하이라이트로 볼륨을 채워주세요." },
      { emoji: "🌸", title: "블러셔", desc: "광대 위가 아닌, 광대 '밑'에서 코 방향으로 둥글게 얹어 시선을 아래로 유도하세요." },
      { emoji: "👁️", title: "눈 & 눈썹", desc: "부드러운 곡선형 눈썹으로 이마 폭을 시각적으로 넓히고, 눈 중앙에 펄 하이라이터로 포인트를 주세요." },
      { emoji: "💋", title: "립", desc: "선명한 립 컬러로 시선을 하관으로 끌어와 얼굴 균형을 맞추세요." },
    ],
  },
};

function Landing() {
  const [face, setFace] = useState<FaceKey>("둥근형");
  const [chatStep, setChatStep] = useState<0 | 1 | 2>(0);
  const current = faceData[face];

  return (
    <div className="min-h-screen bg-background text-ink">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/75 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight gradient-text">JamMe</span>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 gradient-bg-soft opacity-70" aria-hidden />
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-40 gradient-bg"
            aria-hidden
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight">
                유튜브를 따라 해도
                <br />
                <span className="gradient-text">여전히 어려운 화장</span>
              </h1>
              <p className="text-lg text-ink-soft leading-relaxed max-w-xl">
                프로 아티스트의 노하우를 데이터화한 <b className="text-ink">AI 튜터</b>가
                맞춤형 솔루션을 알려드려요.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#pre-register"
                  className="inline-flex items-center gap-2 rounded-full gradient-bg text-white px-7 py-4 font-bold text-base shadow-[var(--shadow-glow)] hover:scale-[1.02] active:scale-100 transition"
                >
                  얼리버드 할인 받기 <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-center gap-5 pt-3">
                <div className="flex -space-x-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white gradient-bg"
                      style={{ opacity: 0.7 + i * 0.1 }}
                    />
                  ))}
                </div>
                <div className="text-sm text-ink-soft">
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-ink">1,000+</span> 명이 좋아해요
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* Problem */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary mb-3">PROBLEM</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              메이크업은 왜 <br /> <span className="gradient-text">향상되지 않을까요?</span>
            </h2>
          </div>

          <div className="grid gap-6">
            {/* Lesson cost — moved to top */}
            <div className="card-soft p-7 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-primary-soft grid place-items-center">
                  <span className="text-xl">💸</span>
                </div>
                <h3 className="font-bold text-lg sm:text-xl">
                  큰 맘 먹고 받는 레슨, 한 번으로는 부족해요
                </h3>
              </div>

              <div className="rounded-3xl bg-surface-alt p-6 sm:p-10">
                <div className="relative w-full max-w-md mx-auto pt-10">
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 text-center">
                    <p className="text-[11px] font-semibold text-ink-soft mb-0.5">평균가</p>
                    <p className="text-2xl sm:text-3xl font-black gradient-text leading-none">
                      10.4만원
                    </p>
                  </div>

                  <svg
                    viewBox="0 0 400 180"
                    className="w-full h-auto"
                    aria-label="레슨 비용 분포 곡선"
                  >
                    <defs>
                      <linearGradient id="bellFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="bellStroke" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="var(--accent)" />
                        <stop offset="50%" stopColor="var(--primary)" />
                        <stop offset="100%" stopColor="var(--accent)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 20 160 Q 130 160 200 30 Q 270 160 380 160 Z"
                      fill="url(#bellFill)"
                    />
                    <path
                      d="M 20 160 Q 130 160 200 30 Q 270 160 380 160"
                      fill="none"
                      stroke="url(#bellStroke)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <line
                      x1="200"
                      y1="30"
                      x2="200"
                      y2="160"
                      stroke="var(--primary)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      opacity="0.6"
                    />
                    <circle cx="200" cy="30" r="5" fill="var(--primary)" />
                    <circle cx="120" cy="130" r="4" fill="var(--primary)" opacity="0.6" />
                    <circle cx="290" cy="130" r="4" fill="var(--primary)" opacity="0.6" />
                    <line x1="20" y1="160" x2="380" y2="160" stroke="var(--border)" strokeWidth="1" />
                  </svg>

                  <div className="flex justify-between px-2 sm:px-4 mt-2 text-xs font-semibold text-ink-soft">
                    <span>8만원</span>
                    <span>15만원</span>
                  </div>
                </div>

                <p className="text-center text-sm text-ink-soft mt-6">
                  메이크업 레슨 평균 단가 <b className="text-ink">10.4만원</b>
                </p>
              </div>
            </div>

            {/* YouTube reality — moved to bottom, redesigned */}
            <div className="card-soft p-7 sm:p-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-2xl bg-primary-soft grid place-items-center">
                  <span className="text-xl">📺</span>
                </div>
                <h3 className="font-bold text-lg sm:text-xl">뷰티 유튜브를 봐도 어려운 실상</h3>
              </div>
              <p className="text-sm font-semibold text-ink-soft mb-6 ml-14">
                당신만 겪은 게 아니에요.
              </p>

              {/* Speech bubbles first */}
              <ul className="space-y-2.5 mb-8">
                {[
                  "유튜버의 화장법이 저한테는 안 어울리는 것같아요.. ",
                  "좋다는 제품 샀는데 어떻게 쓰는지 모르겠어요ㅠ",
                  "제가 잘 하고 있는 건가요..",
                ].map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-3 rounded-2xl bg-surface-alt px-4 py-3 text-sm text-ink-soft"
                  >
                    <span className="text-base">💬</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>

              {/* Stat callout + bar chart */}
              <div className="rounded-2xl bg-muted/60 p-5 sm:p-6">
                <p className="text-center text-sm sm:text-base font-semibold text-ink mb-5">
                  시청자 중 <span className="gradient-text font-extrabold text-lg">48.5%</span>가
                  직접 따라 하지 못하고 있습니다.
                </p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-primary">비실행</span>
                      <span className="text-primary">48.5%</span>
                    </div>
                    <div className="h-4 rounded-full bg-white overflow-hidden">
                      <div
                        className="h-full rounded-full gradient-bg"
                        style={{ width: "48.5%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-ink-soft">시도</span>
                      <span className="text-ink-soft">51.5%</span>
                    </div>
                    <div className="h-4 rounded-full bg-white overflow-hidden">
                      <div
                        className="h-full rounded-full bg-border"
                        style={{ width: "51.5%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="max-w-6xl mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary mb-3">FEATURES</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              세 가지 핵심 기술로 <br className="sm:hidden" />
              <span className="gradient-text">완벽한 메이크업</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <div className="card-soft p-8 lg:row-span-2 flex flex-col">
              <div className="w-12 h-12 rounded-2xl gradient-bg grid place-items-center mb-5">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Core AI</h3>
              <p className="text-sm text-ink-soft leading-relaxed mb-6">
                무엇이든 물어보세요! 맞춤형 솔루션을 드립니다.
              </p>

              <div className="rounded-2xl bg-surface-alt p-5 space-y-4 mt-auto">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full gradient-bg grid place-items-center text-white text-xs font-bold shrink-0">
                    AI
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm shadow-sm">
                    무엇을 도와드릴까요?
                  </div>
                </div>

                {chatStep >= 1 && (
                  <div className="flex gap-3 justify-end">
                    <div className="bg-ink text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm">
                      화장이 잘 무너져요
                    </div>
                  </div>
                )}

                {chatStep >= 2 && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full gradient-bg grid place-items-center text-white text-xs font-bold shrink-0">
                      AI
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm shadow-sm space-y-1.5">
                      <p>지속력의 8할은 <b>기초케어와 파운데이션</b>이에요.</p>
                      <p className="text-xs text-ink-soft">맞춤 루틴을 추천드릴게요 ✨</p>
                    </div>
                  </div>
                )}

                {chatStep < 2 && (
                  <button
                    onClick={() => setChatStep((chatStep + 1) as 0 | 1 | 2)}
                    className="w-full rounded-xl gradient-bg text-white text-sm font-semibold py-3 hover:opacity-90 transition"
                  >
                    {chatStep === 0 ? '"화장이 잘 무너져요" 물어보기' : "AI 답변 보기"}
                  </button>
                )}
                {chatStep === 2 && (
                  <button
                    onClick={() => setChatStep(0)}
                    className="w-full rounded-xl bg-white border border-border text-sm font-semibold py-3"
                  >
                    다시 체험하기
                  </button>
                )}
              </div>
            </div>

            <div className="card-soft p-8 flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-accent/15 grid place-items-center mb-5">
                <Camera className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Smart AR</h3>
              <p className="text-sm text-ink-soft leading-relaxed mb-5">
                실시간으로 얼굴 위에 튜토리얼을 보여드립니다. 거울을 보듯 따라하기만 하세요!
              </p>
            </div>

            <div className="card-soft p-8 flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-primary-soft grid place-items-center mb-5">
                <Wand2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personal Makeup lesson</h3>
              <p className="text-sm text-ink-soft leading-relaxed mb-5">
                피부톤·얼굴형·추구미까지 분석해 나에게 어울리는 메이크업 레슨을 제공합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Face shape selector */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold text-primary mb-3">INTERACTIVE</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              내 얼굴형을 보완하는 화장은?
            </h2>
            <p className="mt-3 text-ink-soft">얼굴형을 선택하면 맞춤 솔루션을 보여드려요.</p>
          </div>

          <div className="card-soft p-5 sm:p-8">
            <div className="grid grid-cols-5 gap-2 mb-6">
              {(Object.keys(faceData) as FaceKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setFace(k)}
                  className={`rounded-2xl px-2 py-3 text-xs sm:text-sm font-semibold transition ${
                    face === k
                      ? "gradient-bg text-white shadow-md"
                      : "bg-surface-alt text-ink-soft hover:bg-muted"
                  }`}
                >
                  {faceData[k].label}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 items-start">
              {/* Before/After compare slider */}
              <div className="space-y-3">
                <div className="rounded-3xl overflow-hidden shadow-[var(--shadow-lift)] border border-border bg-white">
                  <ReactCompareSlider
                    key={face}
                    itemOne={
                      <ReactCompareSliderImage
                        src={current.before}
                        alt={`${current.label} Before`}
                        style={{ objectFit: "cover" }}
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src={current.after}
                        alt={`${current.label} After`}
                        style={{ objectFit: "cover" }}
                      />
                    }
                    changePositionOnHover={false}
                    style={{ height: "100%", aspectRatio: "4 / 5" }}
                    handle={
                      <div className="h-full w-1 gradient-bg relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full gradient-bg text-white grid place-items-center shadow-[var(--shadow-glow)] border-2 border-white">
                          <span className="text-lg font-bold leading-none">⇆</span>
                        </div>
                      </div>
                    }
                  />
                </div>
                <div className="flex justify-between px-1 text-xs font-bold">
                  <span className="rounded-full bg-ink text-white px-3 py-1">BEFORE</span>
                  <span className="rounded-full gradient-bg text-white px-3 py-1">AFTER</span>
                </div>
                <p className="text-center text-xs text-ink-soft">← 핸들을 드래그해서 비교해보세요 →</p>
              </div>

              {/* Solution cards */}
              <div className="space-y-4">
                <div className="rounded-2xl gradient-bg-soft p-5">
                  <p className="text-xs font-semibold text-primary mb-1">특징 · {current.label}</p>
                  <p className="font-bold text-base sm:text-lg text-ink">{current.feature}</p>
                  <p className="mt-3 font-extrabold text-lg sm:text-xl leading-snug gradient-text">
                    {current.headline}
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {current.tips.map((t) => (
                    <div
                      key={t.title}
                      className="rounded-2xl bg-white border border-border p-4 shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl leading-none">{t.emoji}</span>
                        <h4 className="font-bold text-sm sm:text-base text-ink">{t.title}</h4>
                      </div>
                      <p className="text-sm text-ink-soft leading-relaxed">{t.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cheongdam */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
          <div className="rounded-[2rem] overflow-hidden card-soft">
            <div className="p-8 sm:p-12 space-y-6">
              <p className="text-sm font-semibold text-primary">CHEONGDAM ARTIST</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                청담샵 아티스트의 노하우를 <span className="gradient-text">그대로 그대</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: GraduationCap,
                    title: "프리미엄 클래스",
                    desc: "청담샵 아티스트의 노하우가 담긴 영상",
                  },
                  {
                    icon: Repeat,
                    title: "반복 학습",
                    desc: "AR 튜토리얼로 매일 연습 가능",
                  },
                  {
                    icon: ShieldCheck,
                    title: "검증된 노하우",
                    desc: "실제 현장 전문가의 데이터 기반",
                  },
                  {
                    icon: Sparkles,
                    title: "무제한 피드백",
                    desc: "AI가 24시간 코칭",
                  },
                ].map((f) => (
                  <div key={f.title} className="rounded-2xl bg-surface-alt p-5">
                    <f.icon className="w-6 h-6 text-primary mb-3" />
                    <h4 className="font-bold text-sm mb-1">{f.title}</h4>
                    <p className="text-xs text-ink-soft leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pre-register */}
        <section id="pre-register" className="max-w-6xl mx-auto px-5 sm:px-8 pb-24">
          <div className="relative overflow-hidden rounded-[2rem] p-8 sm:p-14 bg-ink text-white text-center shadow-[var(--shadow-lift)]">
            <div
              className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-40 gradient-bg"
              aria-hidden
            />
            <div className="relative space-y-6 max-w-xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> EARLY BIRD
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold">얼리버드 할인 혜택</h2>
              <div className="flex flex-col items-center gap-1">
                <span className="text-white/50 line-through text-sm">정가 7,000원 / 월</span>
                <div className="text-5xl sm:text-6xl font-black gradient-text">
                  3,450원
                  <span className="text-lg text-white/60 font-normal"> / 월</span>
                </div>
                <span className="text-xs text-white/60">50% 할인 · 선착순 마감</span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("신청이 완료되었습니다. 오픈 시 알려드릴게요!");
                }}
                className="space-y-3 pt-4"
              >
                <input
                  type="email"
                  required
                  placeholder="이메일 주소를 입력하세요"
                  className="w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="w-full rounded-2xl gradient-bg py-4 font-bold text-base shadow-[var(--shadow-glow)] hover:scale-[1.01] active:scale-100 transition"
                >
                  알림 받고 신청하기
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-ink-soft">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg gradient-bg" />
            <span className="font-bold text-ink">JamMe</span>
          </div>
          <p>© 2026 JamMe Tech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
