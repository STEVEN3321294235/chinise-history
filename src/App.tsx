import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from './data/questions';
import { PixelTitleScreen } from './components/PixelTitleScreen';
import { PixelTownMap } from './components/PixelTownMap';
import { AnswerRecord, PixelQuizModal } from './components/PixelQuizModal';
import { PixelStageClearScreen, STAGE_PASS_THRESHOLD } from './components/PixelStageClearScreen';
import { PixelEncyclopediaView } from './components/PixelEncyclopediaView';
import { PixelResultsScreen } from './components/PixelResultsScreen';
import { PixelStarIcon } from './components/PixelSprites';
import { pixelSound } from './utils/sound';

type GameScreen = 'TITLE' | 'TOWN' | 'ENCOUNTER' | 'STAGE_CLEAR' | 'ENCYCLOPEDIA' | 'RESULTS';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [activeZoneId, setActiveZoneId] = useState<1 | 2 | 3>(1);
  const [activeQuestionId, setActiveQuestionId] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [hintsUsed, setHintsUsed] = useState<Record<number, number>>({});
  const [soundOn, setSoundOn] = useState<boolean>(true);

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((a) => a.isCorrect).length;

  const activeQuestion: QuizQuestion =
    QUIZ_QUESTIONS.find((q) => q.id === activeQuestionId) ?? QUIZ_QUESTIONS[0];

  const currentStageQuestions = QUIZ_QUESTIONS.filter((q) => q.zoneId === activeQuestion.zoneId);
  const stageQuestionIndex =
    currentStageQuestions.findIndex((q) => q.id === activeQuestion.id) + 1;
  const stageAnsweredCount = currentStageQuestions.filter((q) => Boolean(answers[q.id])).length;
  const stageCorrectCount = currentStageQuestions.filter((q) => answers[q.id]?.isCorrect).length;

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    pixelSound.enabled = next;
    if (next) pixelSound.playStep();
  };

  const handleEnterTown = (zoneId: 1 | 2 | 3) => {
    setActiveZoneId(zoneId);
    setScreen('TOWN');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInteractQuestion = (question: QuizQuestion) => {
    setActiveZoneId(question.zoneId);
    setActiveQuestionId(question.id);
    setScreen('ENCOUNTER');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (questionId: number) => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;
    handleInteractQuestion(q);
  };

  const handleSubmitAnswer = (record: AnswerRecord) => {
    setAnswers((prev) => ({ ...prev, [record.questionId]: record }));
  };

  const handleUnlockHint = (questionId: number, level: 1 | 2 | 3) => {
    setHintsUsed((prev) => ({
      ...prev,
      [questionId]: Math.max(prev[questionId] ?? 0, level),
    }));
  };

  const handleNextQuestionInStage = () => {
    const stageQs = QUIZ_QUESTIONS.filter((q) => q.zoneId === activeQuestion.zoneId);
    const currentIdx = stageQs.findIndex((q) => q.id === activeQuestion.id);

    // Prefer the next unanswered question inside this stage
    const nextUnansweredAfter = stageQs.slice(currentIdx + 1).find((q) => !answers[q.id]);
    const firstUnansweredInStage = stageQs.find((q) => !answers[q.id]);
    const fallbackNext = stageQs[(currentIdx + 1) % stageQs.length];
    const target = nextUnansweredAfter ?? firstUnansweredInStage ?? fallbackNext;

    if (target) {
      setActiveQuestionId(target.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteStage = (zoneId: 1 | 2 | 3 = activeQuestion.zoneId) => {
    setActiveZoneId(zoneId);
    setScreen('STAGE_CLEAR');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStage = () => {
    const nextZone = (activeZoneId < 3 ? activeZoneId + 1 : 3) as 1 | 2 | 3;
    setActiveZoneId(nextZone);
    setScreen('TOWN');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayStage = (zoneId: 1 | 2 | 3) => {
    const stageIds = QUIZ_QUESTIONS.filter((q) => q.zoneId === zoneId).map((q) => q.id);
    setAnswers((prev) => {
      const next = { ...prev };
      for (const id of stageIds) {
        delete next[id];
      }
      return next;
    });
    setHintsUsed((prev) => {
      const next = { ...prev };
      for (const id of stageIds) {
        delete next[id];
      }
      return next;
    });
    setActiveZoneId(zoneId);
    setActiveQuestionId(stageIds[0] ?? 1);
    setScreen('TOWN');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartAll = () => {
    setAnswers({});
    setHintsUsed({});
    setActiveZoneId(1);
    setActiveQuestionId(1);
    setScreen('TOWN');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetToTitle = () => {
    setAnswers({});
    setHintsUsed({});
    setActiveZoneId(1);
    setActiveQuestionId(1);
    setScreen('TITLE');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-pixel font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b-2 ${
      isActive
        ? 'text-[#FEF08A] border-[#FEF08A]'
        : 'text-[#E7E5E4] border-transparent hover:text-white hover:border-[#A8A29E]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#2A2433] text-[#1E1B18]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#1B1722] border-b-3 border-[#110E16]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setScreen('TITLE')}
            className="font-pixel text-xl font-bold text-[#FEF08A] tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
          >
            華夏史鑑
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav aria-label="主導覽" className="hidden md:flex items-center gap-7">
            <button
              type="button"
              onClick={() => setScreen('TITLE')}
              className={navLinkClass(screen === 'TITLE')}
            >
              冒險首頁
            </button>
            <button
              type="button"
              onClick={() => setScreen('TOWN')}
              className={navLinkClass(
                screen === 'TOWN' || screen === 'ENCOUNTER' || screen === 'STAGE_CLEAR'
              )}
            >
              像素小鎮
            </button>
            <button
              type="button"
              onClick={() => setScreen('ENCYCLOPEDIA')}
              className={navLinkClass(screen === 'ENCYCLOPEDIA')}
            >
              人物圖鑑
            </button>
            <button
              type="button"
              onClick={() => setScreen('RESULTS')}
              className={navLinkClass(screen === 'RESULTS')}
            >
              成績簿
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {screen === 'TOWN' || screen === 'ENCOUNTER' || screen === 'STAGE_CLEAR' ? (
              <button
                type="button"
                onClick={() => setScreen('RESULTS')}
                className="pixel-btn px-4 py-1.5 text-xs font-pixel font-bold text-[#1E1B18] bg-[#FEF08A] hover:bg-[#FDE047] whitespace-nowrap shrink-0 cursor-pointer"
              >
                成績簿 ({correctCount}/15)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleEnterTown(activeZoneId)}
                className="pixel-btn px-4 py-1.5 text-xs font-pixel font-bold text-white bg-[#D93829] hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {answeredCount > 0 ? '繼續冒險' : '開始冒險'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile compact nav */}
        <nav
          aria-label="行動版導覽"
          className="md:hidden border-t border-[#322B3D] px-4 py-1.5 flex items-center justify-around gap-2 bg-[#1B1722]"
        >
          <button
            type="button"
            onClick={() => setScreen('TITLE')}
            className={navLinkClass(screen === 'TITLE')}
          >
            首頁
          </button>
          <button
            type="button"
            onClick={() => setScreen('TOWN')}
            className={navLinkClass(
              screen === 'TOWN' || screen === 'ENCOUNTER' || screen === 'STAGE_CLEAR'
            )}
          >
            像素小鎮
          </button>
          <button
            type="button"
            onClick={() => setScreen('ENCYCLOPEDIA')}
            className={navLinkClass(screen === 'ENCYCLOPEDIA')}
          >
            圖鑑
          </button>
          <button
            type="button"
            onClick={() => setScreen('RESULTS')}
            className={navLinkClass(screen === 'RESULTS')}
          >
            成績簿
          </button>
        </nav>
      </header>

      {/* Compact In-Game HUD Utility Strip */}
      {(screen === 'TOWN' || screen === 'ENCOUNTER' || screen === 'STAGE_CLEAR') && (
        <div className="bg-[#231E2B] border-b-2 border-[#141118]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs font-pixel text-[#E7E5E4]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#FEF08A]">
                <PixelStarIcon filled size={14} />
                <span>總星星：{correctCount} / 15</span>
              </span>
              <span aria-hidden="true" className="text-[#57534E]">
                |
              </span>
              <span>每關規則：5 題答啱 {STAGE_PASS_THRESHOLD} 題即挑戰成功</span>
            </div>

            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#322B3D] hover:bg-[#3F364E] border border-[#524863] text-xs font-pixel text-[#FFFDF5] cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#FEF08A]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#A8A29E]" />
              )}
              <span>音效：{soundOn ? '開' : '關'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1">
        {screen === 'TITLE' && (
          <PixelTitleScreen
            answeredCount={answeredCount}
            correctCount={correctCount}
            onEnterTown={handleEnterTown}
            onOpenEncyclopedia={() => setScreen('ENCYCLOPEDIA')}
            onResetAll={handleResetToTitle}
          />
        )}

        {screen === 'TOWN' && (
          <PixelTownMap
            activeZoneId={activeZoneId}
            answers={answers}
            onSelectZone={setActiveZoneId}
            onInteractQuestion={handleInteractQuestion}
            onOpenStageResult={handleCompleteStage}
            onReplayStage={handleReplayStage}
          />
        )}

        {screen === 'ENCOUNTER' && (
          <PixelQuizModal
            question={activeQuestion}
            stageQuestionIndex={stageQuestionIndex}
            stageAnsweredCount={stageAnsweredCount}
            stageCorrectCount={stageCorrectCount}
            existingAnswer={answers[activeQuestion.id]}
            unlockedHintLevel={hintsUsed[activeQuestion.id] ?? 0}
            onSubmitAnswer={handleSubmitAnswer}
            onUnlockHint={handleUnlockHint}
            onBackToMap={() => setScreen('TOWN')}
            onNextQuestionInStage={handleNextQuestionInStage}
            onCompleteStage={() => handleCompleteStage(activeQuestion.zoneId)}
          />
        )}

        {screen === 'STAGE_CLEAR' && (
          <PixelStageClearScreen
            zoneId={activeZoneId}
            answers={answers}
            onNextStage={handleNextStage}
            onReplayStage={() => handleReplayStage(activeZoneId)}
            onExitToTitle={() => setScreen('TITLE')}
            onOpenFinalResults={() => setScreen('RESULTS')}
          />
        )}

        {screen === 'ENCYCLOPEDIA' && (
          <PixelEncyclopediaView onJumpToQuestion={handleJumpToQuestion} />
        )}

        {screen === 'RESULTS' && (
          <PixelResultsScreen
            answers={answers}
            hintsUsed={hintsUsed}
            onRestartAll={handleRestartAll}
            onReplayStage={handleReplayStage}
            onBackToTown={() => setScreen('TOWN')}
            onExitToTitle={() => setScreen('TITLE')}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}
      </main>

      {/* Quiet Retro Footer */}
      <footer className="bg-[#1B1722] border-t-3 border-[#110E16] mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-pixel text-[#A8A29E]">
          <span>華夏史鑑 · 中國歷史像素互動遊戲</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setScreen('ENCYCLOPEDIA')}
              className="hover:text-[#FEF08A] transition-colors cursor-pointer"
            >
              人物圖鑑
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleResetToTitle}
              className="hover:text-[#FEF08A] transition-colors cursor-pointer"
            >
              重設紀錄（新同學）
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
