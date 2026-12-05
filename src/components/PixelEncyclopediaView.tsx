import { useMemo, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { DifficultyTier, QUIZ_QUESTIONS } from '../data/questions';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { pixelSound } from '../utils/sound';

type TierFilter = 'all' | DifficultyTier;

interface PixelEncyclopediaViewProps {
  onJumpToQuestion: (questionId: number) => void;
}

export function PixelEncyclopediaView({ onJumpToQuestion }: PixelEncyclopediaViewProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [maskAnswers, setMaskAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});

  const filtered = useMemo(() => {
    if (tierFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.difficultyTier === tierFilter);
  }, [tierFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="pixel-box p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-pixel font-bold text-[#B91C1C]">
            由淺入深・15 位歷史人物與超詳細提示圖鑑
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E1B18]">
            華夏像素人物圖鑑溫習室
          </h1>
          <p className="text-sm text-[#44403C]">
            依小一至小六由淺入深排列，方便小朋友先看詞語解釋和三層錦囊溫習，也可開啟「遮蔽答案自測」。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF3E0] border-2 border-[#1E1B18]">
            {(
              [
                { id: 'all', label: '全部 15 題' },
                { id: 'beginner', label: '★ 初小入門' },
                { id: 'intermediate', label: '★★ 中小進階' },
                { id: 'advanced', label: '★★★ 高小挑戰' },
              ] as Array<{ id: TierFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  pixelSound.playStep();
                  setTierFilter(tab.id);
                }}
                className={`px-3 py-1.5 text-xs font-pixel font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tierFilter === tab.id
                    ? 'bg-[#1E1B18] text-[#FEF08A]'
                    : 'text-[#44403C] hover:bg-[#FEF3C7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              pixelSound.playStep();
              setMaskAnswers((v) => !v);
              setRevealedIds({});
            }}
            className="pixel-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-pixel font-bold bg-[#FFFDF5] hover:bg-[#FEF3C7] text-[#1E1B18] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {maskAnswers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{maskAnswers ? '顯示全部答案' : '遮蔽答案自測'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => {
          const showAnswer = !maskAnswers || Boolean(revealedIds[item.id]);
          const showHints = Boolean(openHints[item.id]);

          return (
            <article
              key={item.id}
              className="pixel-box p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
            >
              {/* Pixel Character Portrait Card */}
              <div className="md:col-span-3 flex md:flex-col items-center md:items-start gap-3 md:border-r-2 md:border-[#1E1B18]/10 md:pr-4">
                <div className="p-2 bg-[#FAF3E0] border-2 border-[#1E1B18] shrink-0">
                  <PixelCharacterSprite character={item.npcSprite} size={52} />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-[#B91C1C] tabular-nums">
                      第 {item.zoneId} 關・第 {((item.id - 1) % 5) + 1} 題
                    </span>
                    <span className="inline-flex items-center gap-0.5">
                      {Array.from({ length: item.stars }).map((_, i) => (
                        <PixelStarIcon key={i} filled size={12} />
                      ))}
                    </span>
                  </div>
                  <h2 className="font-pixel text-lg font-bold text-[#1E1B18]">{item.npcName}</h2>
                  <p className="text-xs text-[#57534E]">
                    {item.gradeLabel} · {item.era}（{item.eraYear}）
                  </p>
                </div>
              </div>

              {/* Question, Kid Note, Answer & 3 Hints */}
              <div className="md:col-span-9 space-y-3">
                <h3 className="text-lg font-bold text-[#1E1B18] leading-relaxed">
                  {item.question}
                </h3>
                <p className="text-xs text-[#1E3A8A] bg-[#F4F8FF] border border-[#1E3A8A]/20 px-3 py-2">
                  <strong>詞語小字典：</strong>
                  {item.kidFriendlyNote}
                </p>

                {showAnswer ? (
                  <div className="p-3.5 bg-[#ECFDF5] border-2 border-[#1E1B18] space-y-1">
                    <p className="text-sm font-bold text-[#15803D]">
                      標準答案：{item.referenceAnswer}
                    </p>
                    <p className="text-sm text-[#1E1B18] leading-relaxed">{item.explanation}</p>
                  </div>
                ) : (
                  <div className="p-3.5 bg-[#FAF3E0] border-2 border-dashed border-[#1E1B18] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-[#57534E]">答案已遮蔽，先自己試答一次吧！</span>
                    <button
                      type="button"
                      onClick={() => setRevealedIds((p) => ({ ...p, [item.id]: true }))}
                      className="pixel-btn px-3 py-1.5 text-xs font-pixel font-bold bg-[#FFFDF5] cursor-pointer"
                    >
                      揭曉答案
                    </button>
                  </div>
                )}

                {showHints && (
                  <div className="p-4 bg-[#FFFBEB] border-2 border-[#1E1B18] space-y-2 text-sm text-[#1E1B18]">
                    <p className="font-pixel text-xs font-bold text-[#92400E]">
                      阿墨三層超詳細錦囊
                    </p>
                    <p className="leading-relaxed">{item.hints[0]}</p>
                    <p className="leading-relaxed">{item.hints[1]}</p>
                    <p className="leading-relaxed">{item.hints[2]}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      pixelSound.playHint();
                      setOpenHints((p) => ({ ...p, [item.id]: !p[item.id] }));
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-pixel font-bold text-[#92400E] hover:underline cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showHints ? '收起三層詳細錦囊' : '展開三層詳細錦囊'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      pixelSound.playTalk();
                      onJumpToQuestion(item.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-pixel font-bold text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    <span>直接挑戰呢一關</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
