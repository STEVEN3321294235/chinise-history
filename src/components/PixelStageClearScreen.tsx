import { ArrowRight, CheckCircle2, LogOut, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { GAME_ZONES, QUIZ_QUESTIONS } from '../data/questions';
import { AnswerRecord } from './PixelQuizModal';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { pixelSound } from '../utils/sound';

export const STAGE_PASS_THRESHOLD = 3;

interface PixelStageClearScreenProps {
  zoneId: 1 | 2 | 3;
  answers: Record<number, AnswerRecord>;
  onNextStage: () => void;
  onReplayStage: () => void;
  onExitToTitle: () => void;
  onOpenFinalResults: () => void;
}

export function PixelStageClearScreen({
  zoneId,
  answers,
  onNextStage,
  onReplayStage,
  onExitToTitle,
  onOpenFinalResults,
}: PixelStageClearScreenProps) {
  const zoneInfo = GAME_ZONES.find((z) => z.id === zoneId) ?? GAME_ZONES[0];
  const stageQuestions = QUIZ_QUESTIONS.filter((q) => q.zoneId === zoneId);
  const correctCount = stageQuestions.filter((q) => answers[q.id]?.isCorrect).length;
  const isPassed = correctCount >= STAGE_PASS_THRESHOLD;
  const hasNextStage = zoneId < 3;
  const nextZone = hasNextStage ? GAME_ZONES.find((z) => z.id === zoneId + 1) : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Main Pass / Fail Card */}
      <section className="pixel-box overflow-hidden">
        <div
          className={`p-6 sm:p-8 border-b-3 border-[#1E1B18] flex flex-col sm:flex-row items-center justify-between gap-6 ${
            isPassed ? 'bg-[#DCFCE7]' : 'bg-[#FEF3C7]'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-[#FFFDF5] border-3 border-[#1E1B18] shadow-[3px_3px_0_#1E1B18] animate-pixel-bob shrink-0">
              <PixelCharacterSprite character="player" size={56} />
            </div>
            <div className="space-y-1">
              <p className="font-pixel text-xs font-bold text-[#57534E]">
                {zoneInfo.title} · 過關標準：答啱 {STAGE_PASS_THRESHOLD} / 5 題
              </p>
              <h1
                className={`font-pixel text-3xl sm:text-4xl font-bold ${
                  isPassed ? 'text-[#15803D]' : 'text-[#B45309]'
                }`}
              >
                {isPassed ? '挑戰成功！' : '差少少就過關喇！'}
              </h1>
              <p className="text-sm font-bold text-[#1E1B18]">
                {isPassed
                  ? `你喺本關答啱咗 ${correctCount} / 5 題，順利過關！你想點做？`
                  : `你喺本關答啱咗 ${correctCount} / 5 題，只要答啱 3 題就挑戰成功，再試一次啦！`}
              </p>
            </div>
          </div>

          {/* 5 Visual Stars for This Stage */}
          <div className="flex flex-col items-center gap-2 bg-[#FFFDF5] border-3 border-[#1E1B18] px-5 py-3 shrink-0">
            <div className="flex items-center gap-1.5" aria-label={`本關答對 ${correctCount} 題，共 5 題`}>
              {stageQuestions.map((q) => (
                <PixelStarIcon key={q.id} filled={Boolean(answers[q.id]?.isCorrect)} size={22} />
              ))}
            </div>
            <span className="font-mono text-lg font-bold text-[#1E1B18] tabular-nums">
              {correctCount} / 5 題答啱
            </span>
          </div>
        </div>

        {/* 3 Clear Primary-School Action Buttons */}
        <div className="p-6 sm:p-8 bg-[#FFFDF5] space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {isPassed ? (
              hasNextStage && nextZone ? (
                <button
                  type="button"
                  onClick={() => {
                    pixelSound.playTalk();
                    onNextStage();
                  }}
                  className="pixel-btn py-4 px-4 bg-[#15803D] hover:bg-[#166534] text-white font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>挑戰下一關</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    pixelSound.playVictory();
                    onOpenFinalResults();
                  }}
                  className="pixel-btn py-4 px-4 bg-[#D93829] hover:bg-[#B91C1C] text-white font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trophy className="w-4 h-4" />
                  <span>查看全部總成績</span>
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={() => {
                  pixelSound.playTalk();
                  onReplayStage();
                }}
                className="pixel-btn py-4 px-4 bg-[#D93829] hover:bg-[#B91C1C] text-white font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>重新遊玩本關</span>
              </button>
            )}

            {isPassed && (
              <button
                type="button"
                onClick={() => {
                  pixelSound.playStep();
                  onReplayStage();
                }}
                className="pixel-btn py-4 px-4 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#1E1B18] font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>重新遊玩本關</span>
              </button>
            )}

            {!isPassed && hasNextStage && (
              <button
                type="button"
                onClick={() => {
                  pixelSound.playStep();
                  onOpenFinalResults();
                }}
                className="pixel-btn py-4 px-4 bg-[#FAF3E0] hover:bg-[#FEF3C7] text-[#1E1B18] font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>查看成績簿</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onExitToTitle();
              }}
              className="pixel-btn py-4 px-4 bg-white hover:bg-[#F5F5F4] text-[#1E1B18] font-pixel text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>退出返回首頁</span>
            </button>
          </div>

          {isPassed && hasNextStage && nextZone && (
            <p className="text-center text-xs text-[#57534E]">
              下一關預告：<strong>{nextZone.title}</strong>（{nextZone.gradeLabel}）
            </p>
          )}

          {/* Compact 5-Question Answer Recap */}
          <div className="pt-4 border-t-2 border-[#1E1B18]/15 space-y-2.5">
            <h2 className="font-pixel text-sm font-bold text-[#1E1B18]">本關 5 題答題小結</h2>
            <div className="space-y-2">
              {stageQuestions.map((q, idx) => {
                const isOk = Boolean(answers[q.id]?.isCorrect);
                return (
                  <div
                    key={q.id}
                    className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-2 border-[#1E1B18] text-sm ${
                      isOk ? 'bg-[#F0FDF4]' : 'bg-[#FEF2F2]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {isOk ? (
                        <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />
                      )}
                      <span className="font-pixel font-bold text-[#1E1B18] shrink-0">
                        第 {idx + 1} 題 · {q.npcName}
                      </span>
                      <span className="text-xs text-[#57534E] truncate">{q.category}</span>
                    </div>
                    <span className="text-xs font-bold text-[#1E1B18] shrink-0">
                      正確答案：{q.referenceAnswer}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
