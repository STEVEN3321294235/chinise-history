import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Delete,
  Eye,
  Lightbulb,
  Map,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import { GAME_ZONES, QuizQuestion, checkChallengeAnswer } from '../data/questions';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { STAGE_PASS_THRESHOLD } from './PixelStageClearScreen';
import { pixelSound } from '../utils/sound';

export interface AnswerRecord {
  questionId: number;
  selectedOption?: 'A' | 'B' | 'C' | 'D';
  textAnswer?: string;
  isCorrect: boolean;
  revealedAnswer?: boolean;
  attempts: number;
}

interface PixelQuizModalProps {
  question: QuizQuestion;
  stageQuestionIndex: number; // 1..5 within this stage
  stageAnsweredCount: number; // 0..5
  stageCorrectCount: number; // 0..5
  existingAnswer?: AnswerRecord;
  unlockedHintLevel: number; // 0, 1, 2, or 3
  onSubmitAnswer: (record: AnswerRecord) => void;
  onUnlockHint: (questionId: number, level: 1 | 2 | 3) => void;
  onBackToMap: () => void;
  onNextQuestionInStage: () => void;
  onCompleteStage: () => void;
}

export function PixelQuizModal({
  question,
  stageQuestionIndex,
  stageAnsweredCount,
  stageCorrectCount,
  existingAnswer,
  unlockedHintLevel,
  onSubmitAnswer,
  onUnlockHint,
  onBackToMap,
  onNextQuestionInStage,
  onCompleteStage,
}: PixelQuizModalProps) {
  const [draftInput, setDraftInput] = useState(existingAnswer?.textAnswer ?? '');
  const [wrongAttemptMessage, setWrongAttemptMessage] = useState<string | null>(null);
  const [localAttempts, setLocalAttempts] = useState(existingAnswer?.attempts ?? 0);
  const inputRef = useRef<HTMLInputElement>(null);

  const zoneInfo = GAME_ZONES.find((z) => z.id === question.zoneId) ?? GAME_ZONES[0];

  const eliminatedOptions =
    question.part === 'foundation' && unlockedHintLevel >= 3
      ? question.eliminatedOptionsOnHint3 ?? []
      : [];

  useEffect(() => {
    setDraftInput(existingAnswer?.textAnswer ?? '');
    setWrongAttemptMessage(null);
    setLocalAttempts(existingAnswer?.attempts ?? 0);
  }, [question.id, existingAnswer]);

  useEffect(() => {
    if (question.part === 'challenge' && !existingAnswer && inputRef.current) {
      inputRef.current.focus();
    }
  }, [question.id, question.part, existingAnswer]);

  const handleSelectMc = useCallback(
    (optKey: 'A' | 'B' | 'C' | 'D') => {
      if (existingAnswer) return;
      if (eliminatedOptions.includes(optKey)) return;
      const isCorrect = optKey === question.correctOption;
      if (isCorrect) {
        pixelSound.playCorrect();
      } else {
        pixelSound.playWrong();
      }
      onSubmitAnswer({
        questionId: question.id,
        selectedOption: optKey,
        isCorrect,
        attempts: 1,
      });
    },
    [existingAnswer, eliminatedOptions, question.correctOption, question.id, onSubmitAnswer]
  );

  // Keyboard shortcuts for MC options (A/B/C/D or 1/2/3/4) and Esc to map
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isTyping) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onBackToMap();
        return;
      }

      if (question.part === 'foundation' && !existingAnswer) {
        const keyMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
          A: 'A',
          B: 'B',
          C: 'C',
          D: 'D',
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
        };
        const chosen = keyMap[e.key.toUpperCase()];
        if (chosen && !eliminatedOptions.includes(chosen)) {
          e.preventDefault();
          handleSelectMc(chosen);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question.part, existingAnswer, eliminatedOptions, handleSelectMc, onBackToMap]);

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (existingAnswer) return;
    const trimmed = draftInput.trim();
    if (!trimmed) {
      setWrongAttemptMessage('請先輸入答案，或者撳右邊「阿墨三層錦囊」睇故事提示呀！');
      return;
    }

    const nextAttempts = localAttempts + 1;
    setLocalAttempts(nextAttempts);

    if (checkChallengeAnswer(question, trimmed)) {
      pixelSound.playCorrect();
      setWrongAttemptMessage(null);
      onSubmitAnswer({
        questionId: question.id,
        textAnswer: trimmed,
        isCorrect: true,
        attempts: nextAttempts,
      });
    } else {
      pixelSound.playWrong();
      setWrongAttemptMessage(
        `第 ${nextAttempts} 次核對仲差少少！可以開右邊「阿墨錦囊」（開到第 3 層仲有像素字卡幫你拼字），改完再試，或者按「顯示答案」！`
      );
    }
  };

  const handleRevealChallenge = () => {
    if (existingAnswer) return;
    pixelSound.playHint();
    onSubmitAnswer({
      questionId: question.id,
      textAnswer: draftInput.trim() || '（未填寫）',
      isCorrect: false,
      revealedAnswer: true,
      attempts: localAttempts,
    });
    setWrongAttemptMessage(null);
  };

  const handleWordTileClick = (char: string) => {
    if (existingAnswer) return;
    pixelSound.playStep();
    setDraftInput((prev) => `${prev}${char}`);
    setWrongAttemptMessage(null);
  };

  const handleBackspace = () => {
    if (existingAnswer) return;
    pixelSound.playStep();
    setDraftInput((prev) => prev.slice(0, -1));
  };

  const handleUnlockHintClick = (level: 1 | 2 | 3) => {
    pixelSound.playHint();
    onUnlockHint(question.id, level);
  };

  const isStageComplete = stageAnsweredCount >= 5;
  const remainingInStage = Math.max(0, 5 - stageAnsweredCount);

  const npcSpeech = existingAnswer
    ? existingAnswer.isCorrect
      ? question.npcCorrectSay
      : question.npcWrongSay
    : question.npcGreeting;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            pixelSound.playStep();
            onBackToMap();
          }}
          className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-pixel font-bold bg-[#FFFDF5] text-[#1E1B18] hover:bg-[#FAF3E0] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Map className="w-3.5 h-3.5" />
          <span>返回像素小鎮</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs font-pixel text-[#FFFDF5]">
          <span className="inline-flex items-center gap-0.5">
            {Array.from({ length: question.stars }).map((_, i) => (
              <PixelStarIcon key={i} filled size={13} />
            ))}
          </span>
          <span>{zoneInfo.title}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">第 {stageQuestionIndex} / 5 題</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#FEF08A]">
            本關答啱 {stageCorrectCount}/{STAGE_PASS_THRESHOLD} 過關
          </span>
        </div>
      </div>

      {/* Main Two-Column Pixel RPG Encounter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Character Encounter + Question & Answer */}
        <section className="lg:col-span-7 pixel-box overflow-hidden">
          {/* RPG Character Encounter Stage Banner */}
          <div className="bg-[#DCEFD2] border-b-3 border-[#1E1B18] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-end gap-3 shrink-0">
              <div className="p-1.5 bg-[#FFFDF5] border-2 border-[#1E1B18] shadow-[2px_2px_0_#1E1B18]">
                <PixelCharacterSprite character="player" size={44} />
              </div>
              <span className="font-pixel text-xs font-bold text-[#57534E] pb-2">VS</span>
              <div className="p-1.5 bg-[#FFFDF5] border-2 border-[#1E1B18] shadow-[2px_2px_0_#1E1B18] animate-pixel-bob">
                <PixelCharacterSprite character={question.npcSprite} size={52} />
              </div>
            </div>

            <div className="flex-1 bg-[#FFFDF5] border-2 border-[#1E1B18] p-3 space-y-1">
              <p className="text-xs font-pixel font-bold text-[#B91C1C]">
                {question.npcName}（{question.npcRole}）
              </p>
              <p className="text-sm text-[#1E1B18] leading-snug">{npcSpeech}</p>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Clean Unboxed Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pb-3 border-b-2 border-[#1E1B18]/10">
              <span>
                {question.gradeLabel} · {question.category} · {question.era}
              </span>
              <span className="font-mono tabular-nums">
                本關進度 {stageAnsweredCount} / 5 題
              </span>
            </div>

            {/* Question Stem + Primary School Kid-Friendly Note */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B18] leading-relaxed">
                {question.question}
              </h2>

              <div className="p-3 bg-[#F4F8FF] border-2 border-[#1E3A8A]/25 text-sm text-[#1E3A8A] leading-relaxed">
                <span className="font-pixel font-bold">詞語小字典：</span>
                {question.kidFriendlyNote}
              </div>
            </div>

            {/* Part 1: 4 Pixel Choice Buttons */}
            {question.part === 'foundation' && question.options && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" role="radiogroup" aria-label="答案選項">
                {question.options.map((opt) => {
                  const isSelected = existingAnswer?.selectedOption === opt.key;
                  const isCorrectOpt = opt.key === question.correctOption;
                  const isEliminated = !existingAnswer && eliminatedOptions.includes(opt.key);
                  const isDisabled = Boolean(existingAnswer) || isEliminated;

                  let btnColor = 'bg-[#FFFDF5] text-[#1E1B18] hover:bg-[#FFF7D6]';
                  let keyBg = 'bg-[#FAF3E0] text-[#1E1B18]';
                  let statusLabel: string | null = null;

                  if (existingAnswer) {
                    if (isCorrectOpt) {
                      btnColor = 'bg-[#DCFCE7] text-[#14532D]';
                      keyBg = 'bg-[#15803D] text-white';
                      statusLabel = '✓ 正確';
                    } else if (isSelected && !isCorrectOpt) {
                      btnColor = 'bg-[#FEE2E2] text-[#7F1D1D]';
                      keyBg = 'bg-[#D93829] text-white';
                      statusLabel = '✗ 已選';
                    } else {
                      btnColor = 'bg-[#F5F5F4] text-[#78716C] opacity-70';
                      keyBg = 'bg-[#E7E5E4] text-[#78716C]';
                    }
                  } else if (isEliminated) {
                    btnColor = 'bg-[#F5F5F4] text-[#A8A29E] opacity-60';
                    keyBg = 'bg-[#E7E5E4] text-[#A8A29E]';
                    statusLabel = '已排除';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleSelectMc(opt.key)}
                      className={`pixel-btn flex items-center justify-between gap-3 p-3.5 text-left min-h-[60px] ${
                        isDisabled ? 'cursor-default' : 'cursor-pointer'
                      } ${btnColor}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 border-2 border-[#1E1B18] font-mono text-sm font-bold flex items-center justify-center shrink-0 ${keyBg}`}
                        >
                          {opt.key}
                        </span>
                        <span
                          className={`text-base font-bold leading-snug ${
                            isEliminated ? 'line-through' : ''
                          }`}
                        >
                          {opt.text}
                        </span>
                      </div>
                      {statusLabel && (
                        <span className="text-xs font-pixel font-bold shrink-0 whitespace-nowrap">
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Part 2: Open-Ended Challenge Input + Hint-3 Pixel Word Tiles */}
            {question.part === 'challenge' && (
              <div className="space-y-4">
                <form onSubmit={handleChallengeSubmit} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                    <span>參考字數：{question.answerLengthHint}（繁體／簡體均可）</span>
                    {!existingAnswer && draftInput && (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleBackspace}
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1E1B18] cursor-pointer"
                        >
                          <Delete className="w-3.5 h-3.5" />
                          <span>刪一字</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDraftInput('')}
                          className="text-[#B91C1C] hover:underline cursor-pointer"
                        >
                          清空
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      ref={inputRef}
                      type="text"
                      value={draftInput}
                      disabled={Boolean(existingAnswer)}
                      onChange={(e) => {
                        setDraftInput(e.target.value);
                        if (wrongAttemptMessage) setWrongAttemptMessage(null);
                      }}
                      placeholder="請在此輸入答案..."
                      className="flex-1 px-4 py-3 text-base font-bold bg-white border-3 border-[#1E1B18] text-[#1E1B18] placeholder:text-[#A8A29E] focus:bg-[#FFFDF0] focus:outline-none disabled:bg-[#F5F5F4]"
                    />
                    {!existingAnswer && (
                      <button
                        type="submit"
                        className="pixel-btn inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-pixel font-bold text-white bg-[#D93829] hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>核對答案</span>
                      </button>
                    )}
                  </div>

                  {/* Clickable Pixel Character Tiles unlocked on Hint 3 */}
                  {!existingAnswer && unlockedHintLevel >= 3 && question.wordBankChoices && (
                    <div className="p-3.5 bg-[#FFFBEB] border-2 border-[#1E1B18] space-y-2.5">
                      <p className="text-xs font-pixel font-bold text-[#92400E]">
                        錦囊三・像素拼字卡（點擊漢字自動輸入）
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {question.wordBankChoices.map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => handleWordTileClick(ch)}
                            className="pixel-btn w-11 h-11 bg-[#FFFDF5] hover:bg-[#FDE68A] text-lg font-bold text-[#1E1B18] flex items-center justify-center cursor-pointer"
                          >
                            {ch}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {!existingAnswer && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleRevealChallenge}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1E1B18] underline underline-offset-4 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>直接顯示參考答案</span>
                      </button>
                    </div>
                  )}
                </form>

                {wrongAttemptMessage && !existingAnswer && (
                  <div
                    role="status"
                    className="p-3.5 bg-[#FEF3C7] border-2 border-[#1E1B18] text-sm text-[#78350F] flex items-start gap-2.5"
                  >
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" />
                    <span>{wrongAttemptMessage}</span>
                  </div>
                )}
              </div>
            )}

            {/* Answer Explanation Box */}
            {existingAnswer && (
              <div
                role="status"
                className={`p-4 border-3 border-[#1E1B18] space-y-2.5 ${
                  existingAnswer.isCorrect ? 'bg-[#DCFCE7]' : 'bg-[#FEE2E2]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {existingAnswer.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#B91C1C]" />
                    )}
                    <span
                      className={`font-pixel text-base font-bold ${
                        existingAnswer.isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {existingAnswer.isCorrect
                        ? '答啱咗！獲得 1 顆歷史星星！'
                        : '差少少！記住呢個歷史小知識啦'}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#1E1B18]">
                    標準答案：{question.referenceAnswer}
                  </span>
                </div>

                <p className="text-sm text-[#1E1B18] leading-relaxed">
                  <span className="font-bold">歷史小百科：</span>
                  {question.explanation}
                </p>
              </div>
            )}

            {/* Footer Controls */}
            <div className="pt-4 border-t-2 border-[#1E1B18]/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  pixelSound.playStep();
                  onBackToMap();
                }}
                className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-pixel font-bold bg-[#FFFDF5] text-[#1E1B18] hover:bg-[#FAF3E0] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回小鎮</span>
              </button>

              {isStageComplete ? (
                <button
                  type="button"
                  onClick={() => {
                    if (stageCorrectCount >= STAGE_PASS_THRESHOLD) {
                      pixelSound.playVictory();
                    } else {
                      pixelSound.playTalk();
                    }
                    onCompleteStage();
                  }}
                  className="pixel-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-pixel font-bold bg-[#D93829] text-white hover:bg-[#B91C1C] cursor-pointer whitespace-nowrap"
                >
                  <Trophy className="w-4 h-4" />
                  <span>完成本關！查看結果（答啱 {stageCorrectCount}/5）</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    pixelSound.playTalk();
                    onNextQuestionInStage();
                  }}
                  className={`pixel-btn inline-flex items-center gap-1.5 px-5 py-2 text-xs font-pixel font-bold cursor-pointer whitespace-nowrap ${
                    existingAnswer
                      ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                      : 'bg-[#FAF3E0] text-[#1E1B18] hover:bg-[#FDE68A]'
                  }`}
                >
                  <span>下一題（本關仲有 {remainingInStage} 題）</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right 5 Cols: Super-Detailed 3-Tier Hint Companion */}
        <aside className="lg:col-span-5 pixel-box p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-[#1E1B18]/15">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-[#FAF3E0] border-2 border-[#1E1B18] shrink-0">
                <PixelCharacterSprite character="guide" size={38} />
              </div>
              <div>
                <h3 className="font-pixel text-base font-bold text-[#1E1B18]">
                  阿墨三層詳細錦囊
                </h3>
                <p className="text-xs text-[#57534E]">唔識答可以逐層打開睇提示</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[#92400E] tabular-nums shrink-0">
              {unlockedHintLevel}/3
            </span>
          </div>

          {/* Hint 1 */}
          <div>
            {unlockedHintLevel >= 1 ? (
              <div className="p-3.5 bg-[#FFFDF5] border-2 border-[#1E1B18] space-y-1.5">
                <p className="text-xs font-pixel font-bold text-[#15803D]">
                  第一層・故事小線索
                </p>
                <p className="text-sm text-[#1E1B18] leading-relaxed">{question.hints[0]}</p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleUnlockHintClick(1)}
                className="pixel-btn w-full flex items-center justify-between px-4 py-3 text-sm font-pixel font-bold text-[#1E1B18] bg-[#FAF3E0] hover:bg-[#FEF3C7] cursor-pointer"
              >
                <span>開啟錦囊一：聽故事找線索</span>
                <span className="font-mono text-xs">1/3</span>
              </button>
            )}
          </div>

          {/* Hint 2 */}
          <div>
            {unlockedHintLevel >= 2 ? (
              <div className="p-3.5 bg-[#F0F9FF] border-2 border-[#1E1B18] space-y-1.5">
                <p className="text-xs font-pixel font-bold text-[#0369A1]">
                  第二層・讀題偵探術
                </p>
                <p className="text-sm text-[#1E1B18] leading-relaxed">{question.hints[1]}</p>
              </div>
            ) : (
              <button
                type="button"
                disabled={unlockedHintLevel < 1}
                onClick={() => handleUnlockHintClick(2)}
                className="pixel-btn w-full flex items-center justify-between px-4 py-3 text-sm font-pixel font-bold text-[#1E1B18] bg-[#FFFDF5] hover:bg-[#E0F2FE] disabled:bg-[#F5F5F4] disabled:text-[#A8A29E] disabled:cursor-not-allowed cursor-pointer"
              >
                <span>
                  {unlockedHintLevel < 1
                    ? '先開錦囊一以解鎖錦囊二'
                    : '開啟錦囊二：題目關鍵字拆解'}
                </span>
                <span className="font-mono text-xs">2/3</span>
              </button>
            )}
          </div>

          {/* Hint 3 */}
          <div>
            {unlockedHintLevel >= 3 ? (
              <div className="p-3.5 bg-[#FEF3C7] border-2 border-[#1E1B18] space-y-1.5">
                <p className="text-xs font-pixel font-bold text-[#B45309]">
                  第三層・終極幫手
                  {question.part === 'foundation' ? '（已幫你排除 2 個錯項！）' : '（已解鎖像素拼字卡！）'}
                </p>
                <p className="text-sm text-[#1E1B18] leading-relaxed">{question.hints[2]}</p>
              </div>
            ) : (
              <button
                type="button"
                disabled={unlockedHintLevel < 2}
                onClick={() => handleUnlockHintClick(3)}
                className="pixel-btn w-full flex items-center justify-between px-4 py-3 text-sm font-pixel font-bold text-[#1E1B18] bg-[#FFFDF5] hover:bg-[#FEF3C7] disabled:bg-[#F5F5F4] disabled:text-[#A8A29E] disabled:cursor-not-allowed cursor-pointer"
              >
                <span>
                  {unlockedHintLevel < 2
                    ? '先開錦囊二以解鎖終極幫手'
                    : question.part === 'foundation'
                    ? '開啟錦囊三：排除 2 個錯誤選項'
                    : '開啟錦囊三：拆字提示＋像素字卡'}
                </span>
                <span className="font-mono text-xs">3/3</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
