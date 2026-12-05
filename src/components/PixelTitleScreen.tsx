import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { GAME_ZONES, PIXEL_ASSETS } from '../data/questions';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { ResilientImage } from './ResilientImage';
import { pixelSound } from '../utils/sound';

interface PixelTitleScreenProps {
  answeredCount: number;
  correctCount: number;
  onEnterTown: (zoneId: 1 | 2 | 3) => void;
  onOpenEncyclopedia: () => void;
  onResetAll: () => void;
}

export function PixelTitleScreen({
  answeredCount,
  correctCount,
  onEnterTown,
  onOpenEncyclopedia,
  onResetAll,
}: PixelTitleScreenProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 16-Bit RPG Title Banner Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 pixel-box p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-pixel font-bold text-[#B91C1C]">
              開放日小學生互動遊戲 · 每關 5 題，答啱 3 題即挑戰成功！
            </p>
            <h1 className="font-pixel text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1E1B18] leading-tight">
              華夏像素小鎮：中國歷史大冒險
            </h1>
            <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
              操控像素小書童喺古鎮裡自由散步，搵屈原、秦始皇、諸葛亮同香港屏山長老等 15 位歷史人物傾計答題！唔識答可以打開「阿墨三層錦囊」聽故事提示，由淺入深輕鬆闖關。
            </p>

            {/* Cute Pixel Cast Parade */}
            <div className="flex flex-wrap items-end gap-3 pt-1">
              {(
                [
                  { id: 'player', label: '小書童' },
                  { id: 'quyuan', label: '屈原' },
                  { id: 'qinshihuang', label: '秦始皇' },
                  { id: 'zhugeliang', label: '諸葛亮' },
                  { id: 'elder', label: '屏山長老' },
                  { id: 'taizong', label: '唐太宗' },
                ] as const
              ).map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col items-center p-2 bg-[#FAF3E0] border-2 border-[#1E1B18]"
                >
                  <div className="animate-pixel-bob">
                    <PixelCharacterSprite character={c.id} size={36} />
                  </div>
                  <span className="mt-1 text-[10px] font-pixel font-bold text-[#1E1B18]">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t-2 border-[#1E1B18]/15 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                pixelSound.playTalk();
                onEnterTown(1);
              }}
              className="pixel-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-pixel font-bold text-white bg-[#D93829] hover:bg-[#B91C1C] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{answeredCount > 0 ? `繼續冒險（已得 ${correctCount} 星）` : '開始第一關冒險'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onOpenEncyclopedia();
              }}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-3 text-sm font-pixel font-bold text-[#1E1B18] bg-[#FFFDF5] hover:bg-[#FAF3E0] cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              <span>人物圖鑑</span>
            </button>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  pixelSound.playStep();
                  onResetAll();
                }}
                className="pixel-btn inline-flex items-center gap-1.5 px-4 py-3 text-xs font-pixel font-bold text-[#1E1B18] bg-[#FEF3C7] hover:bg-[#FDE68A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重設紀錄（新同學）</span>
              </button>
            )}
          </div>
        </div>

        {/* Generated 16-bit Pixel Village Key Art */}
        <div className="lg:col-span-5 pixel-box overflow-hidden relative min-h-[250px] lg:min-h-0 bg-[#6EA85C]">
          <ResilientImage
            src={PIXEL_ASSETS.titleBanner}
            alt="16-bit 像素風格中國古代歷史小鎮全景插畫"
            caption="華夏像素小鎮"
            className="w-full h-full object-cover pixelated"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1B18]/90 via-[#1E1B18]/45 to-transparent p-4">
            <p className="font-pixel text-xs text-[#FEF08A]">
              玩法：用方向鍵或直接點擊地圖人物答題，每關答啱 3 題即過關！
            </p>
          </div>
        </div>
      </section>

      {/* 3 Difficulty Tiers */}
      <section className="space-y-4">
        <h2 className="font-pixel text-2xl font-bold text-white">
          選擇關卡（由淺入深・每關 5 題）
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {GAME_ZONES.map((z) => (
            <article key={z.id} className="pixel-box p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-xs font-bold text-[#57534E]">
                    {z.gradeLabel}
                  </span>
                  <span className="inline-flex items-center gap-0.5">
                    {Array.from({ length: z.stars }).map((_, idx) => (
                      <PixelStarIcon key={idx} filled size={14} />
                    ))}
                  </span>
                </div>
                <h3 className="font-pixel text-xl font-bold text-[#1E1B18]">{z.title}</h3>
                <p className="text-sm text-[#44403C] leading-relaxed">{z.description}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  pixelSound.playTalk();
                  onEnterTown(z.id);
                }}
                className="pixel-btn w-full py-2.5 px-4 text-xs font-pixel font-bold bg-[#FAF3E0] hover:bg-[#FEF3C7] text-[#1E1B18] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>進入{z.title.split('：')[1]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
