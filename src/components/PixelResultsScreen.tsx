import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, LogOut, Map, RotateCcw, XCircle } from 'lucide-react';
import { GAME_ZONES, QUIZ_QUESTIONS } from '../data/questions';
import { AnswerRecord } from './PixelQuizModal';
import { STAGE_PASS_THRESHOLD } from './PixelStageClearScreen';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { pixelSound } from '../utils/sound';

type ReviewFilter = 'all' | 'incorrect' | 'hinted';

interface PixelResultsScreenProps {
  answers: Record<number, AnswerRecord>;
  hintsUsed: Record<number, number>;
  onRestartAll: () => void;
  onReplayStage: (zoneId: 1 | 2 | 3) => void;
  onBackToTown: () => void;
  onExitToTitle: () => void;
  onJumpToQuestion: (questionId: number) => void;
}

export function PixelResultsScreen({
  answers,
  hintsUsed,
  onRestartAll,
  onReplayStage,
  onBackToTown,
  onExitToTitle,
  onJumpToQuestion,
}: PixelResultsScreenProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const stats = useMemo(() => {
    const total = QUIZ_QUESTIONS.length;
    const totalCorrect = QUIZ_QUESTIONS.filter((q) => answers[q.id]?.isCorrect).length;
    const totalAnswered = QUIZ_QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
    const totalHints = QUIZ_QUESTIONS.reduce((sum, q) => sum + (hintsUsed[q.id] ?? 0), 0);
    const incorrectCount = QUIZ_QUESTIONS.filter((q) => !answers[q.id]?.isCorrect).length;

    const zones = GAME_ZONES.map((z) => {
      const qs = QUIZ_QUESTIONS.filter((q) => q.zoneId === z.id);
      const answered = qs.filter((q) => Boolean(answers[q.id])).length;
      const correct = qs.filter((q) => answers[q.id]?.isCorrect).length;
      const completed = answered === qs.length;
      const passed = completed && correct >= STAGE_PASS_THRESHOLD;
      return { ...z, answered, correct, completed, passed };
    });

    const stagesPassed = zones.filter((z) => z.passed).length;

    let rank = '見習歷史小探險家';
    let praise = '每關只要答啱 3 / 5 題就挑戰成功！快啲返去小鎮搵大家傾計答題啦！';
    if (totalCorrect === 15) {
      rank = '滿分像素狀元・華夏通博士';
      praise = '太犀利啦！三個關卡全部滿分過關，15 顆歷史星星全部到手！';
    } else if (stagesPassed === 3) {
      rank = '三關制霸・歷史小博士';
      praise = '恭喜你成功通過全部三個關卡，對中國歷史同香港古蹟掌握非常出色！';
    } else if (stagesPassed >= 1) {
      rank = '勇敢勤學・小書童勇者';
      praise = `你已經成功通過 ${stagesPassed} 個關卡！可以繼續挑戰其他關卡或重玩刷高分。`;
    }

    return {
      total,
      totalCorrect,
      totalAnswered,
      totalHints,
      incorrectCount,
      zones,
      rank,
      praise,
    };
  }, [answers, hintsUsed]);

  const filtered = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (filter === 'all') return true;
      if (filter === 'incorrect') return !answers[q.id]?.isCorrect;
      return (hintsUsed[q.id] ?? 0) > 0;
    });
  }, [filter, answers, hintsUsed]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Pixel Scoreboard */}
      <section className="pixel-box p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#FEF3C7] border-3 border-[#1E1B18] shrink-0">
              <PixelCharacterSprite character="player" size={56} />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-pixel font-bold text-[#B91C1C]">
                總成績簿 · 總收集 {stats.totalCorrect} / {stats.total} 顆星星（每關 3/5 題即過關）
              </p>
              <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E1B18]">
                {stats.rank}
              </h1>
              <p className="text-sm text-[#44403C] max-w-2xl leading-relaxed">{stats.praise}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onBackToTown();
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-pixel font-bold text-white bg-[#15803D] hover:bg-[#166534] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Map className="w-4 h-4" />
              <span>返回小鎮</span>
            </button>
            <button
              type="button"
              onClick={() => {
                pixelSound.playTalk();
                onRestartAll();
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-pixel font-bold text-[#1E1B18] bg-[#FAF3E0] hover:bg-[#FEF3C7] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>全部重新開始</span>
            </button>
            <button
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onExitToTitle();
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-pixel font-bold text-[#1E1B18] bg-white hover:bg-[#F5F5F4] cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-4 h-4" />
              <span>退出首頁</span>
            </button>
          </div>
        </div>

        {/* 3 Stage Pass/Fail Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t-2 border-[#1E1B18]/15">
          {stats.zones.map((z) => (
            <div
              key={z.id}
              className={`p-4 border-2 border-[#1E1B18] flex flex-col justify-between gap-3 ${
                z.passed ? 'bg-[#F0FDF4]' : z.completed ? 'bg-[#FEF3C7]' : 'bg-[#FFFDF5]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-sm font-bold text-[#1E1B18]">{z.title}</span>
                  <span
                    className={`text-xs font-pixel font-bold ${
                      z.passed
                        ? 'text-[#15803D]'
                        : z.completed
                        ? 'text-[#B45309]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    {z.passed ? '✓ 挑戰成功' : z.completed ? '未達 3 題' : '進行中'}
                  </span>
                </div>
                <p className="font-mono text-2xl font-bold text-[#1E1B18] tabular-nums flex items-center gap-1.5">
                  <PixelStarIcon filled={z.passed} size={18} />
                  <span>{z.correct} / 5</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  pixelSound.playTalk();
                  onReplayStage(z.id);
                }}
                className="pixel-btn w-full py-2 text-xs font-pixel font-bold bg-[#FFFDF5] hover:bg-[#FAF3E0] text-[#1E1B18] cursor-pointer"
              >
                {z.answered > 0 ? '重新遊玩呢一關' : '開始呢一關'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Review List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-pixel text-xl font-bold text-white">
            逐題歷史解析（共開啟 {stats.totalHints} 次錦囊）
          </h2>

          <div className="inline-flex items-center gap-1 p-1 bg-[#FFFDF5] border-2 border-[#1E1B18] self-start sm:self-auto">
            {(
              [
                { id: 'all', label: `全部 (${stats.total})` },
                { id: 'incorrect', label: `未答啱 (${stats.incorrectCount})` },
                { id: 'hinted', label: '曾用錦囊' },
              ] as Array<{ id: ReviewFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-pixel font-bold cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#1E1B18] text-[#FEF08A]'
                    : 'text-[#44403C] hover:bg-[#FAF3E0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filtered.map((q) => {
            const ans = answers[q.id];
            const hints = hintsUsed[q.id] ?? 0;

            let userDisplay = '尚未作答';
            if (ans) {
              if (q.part === 'foundation' && ans.selectedOption) {
                const matched = q.options?.find((o) => o.key === ans.selectedOption);
                userDisplay = matched ? `${matched.key}. ${matched.text}` : ans.selectedOption;
              } else if (ans.textAnswer) {
                userDisplay = ans.textAnswer;
              }
            }

            return (
              <article key={q.id} className="pixel-box p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-[#1E1B18]/10">
                  <div className="flex items-center gap-2.5">
                    <div className="bg-[#FAF3E0] border border-[#1E1B18] p-0.5 shrink-0">
                      <PixelCharacterSprite character={q.npcSprite} size={30} />
                    </div>
                    <span className="font-pixel text-sm font-bold text-[#1E1B18]">
                      第 {q.zoneId} 關 · {q.npcName}
                    </span>
                    <span className="text-xs text-[#57534E]">
                      {q.gradeLabel} {hints > 0 ? `· 用咗 ${hints} 層錦囊` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-pixel font-bold">
                    {ans?.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                        <span className="text-[#15803D]">答啱</span>
                      </>
                    ) : ans ? (
                      <>
                        <XCircle className="w-4 h-4 text-[#B91C1C]" />
                        <span className="text-[#B91C1C]">未答啱</span>
                      </>
                    ) : (
                      <>
                        <HelpCircle className="w-4 h-4 text-[#78716C]" />
                        <span className="text-[#78716C]">未作答</span>
                      </>
                    )}
                  </div>
                </div>

                <p className="text-base font-bold text-[#1E1B18]">{q.question}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-2.5 bg-[#FAF3E0] border border-[#1E1B18]/30">
                    <span className="text-xs text-[#57534E] block">你的答案</span>
                    <span className="font-bold text-[#1E1B18]">{userDisplay}</span>
                  </div>
                  <div className="p-2.5 bg-[#ECFDF5] border border-[#1E1B18]/30">
                    <span className="text-xs text-[#57534E] block">標準答案</span>
                    <span className="font-bold text-[#15803D]">{q.referenceAnswer}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-xs sm:text-sm text-[#44403C]">{q.explanation}</p>
                  <button
                    type="button"
                    onClick={() => {
                      pixelSound.playTalk();
                      onJumpToQuestion(q.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-pixel font-bold text-[#B91C1C] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>檢視呢一題</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
