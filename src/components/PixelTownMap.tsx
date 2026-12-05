import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  MessageSquare,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import {
  GAME_ZONES,
  QUIZ_QUESTIONS,
  QuizQuestion,
  STROLLING_VILLAGERS,
  StrollingVillager,
} from '../data/questions';
import { AnswerRecord } from './PixelQuizModal';
import { STAGE_PASS_THRESHOLD } from './PixelStageClearScreen';
import { PixelCharacterSprite, PixelStarIcon } from './PixelSprites';
import { pixelSound } from '../utils/sound';

const COLS = 16;
const ROWS = 10;

interface PixelTownMapProps {
  activeZoneId: 1 | 2 | 3;
  answers: Record<number, AnswerRecord>;
  onSelectZone: (zoneId: 1 | 2 | 3) => void;
  onInteractQuestion: (question: QuizQuestion) => void;
  onOpenStageResult: (zoneId: 1 | 2 | 3) => void;
  onReplayStage: (zoneId: 1 | 2 | 3) => void;
}

interface TownTalkBanner {
  speakerName: string;
  speakerRole: string;
  sprite: StrollingVillager['sprite'];
  text: string;
}

export function PixelTownMap({
  activeZoneId,
  answers,
  onSelectZone,
  onInteractQuestion,
  onOpenStageResult,
  onReplayStage,
}: PixelTownMapProps) {
  const [playerPos, setPlayerPos] = useState<{ x: number; y: number }>({ x: 3, y: 6 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [patrolTick, setPatrolTick] = useState(0);
  const [townBanner, setTownBanner] = useState<TownTalkBanner | null>(null);

  const zoneInfo = GAME_ZONES.find((z) => z.id === activeZoneId) ?? GAME_ZONES[0];

  const zoneQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.zoneId === activeZoneId),
    [activeZoneId]
  );

  const zoneVillagers = useMemo(
    () => STROLLING_VILLAGERS.filter((v) => v.zoneId === activeZoneId),
    [activeZoneId]
  );

  // Reset player starting position when switching zones
  useEffect(() => {
    setPlayerPos({ x: 3, y: 6 });
    setTownBanner(null);
  }, [activeZoneId]);

  // Animate strolling townsfolk every 1.4 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPatrolTick((t) => t + 1);
    }, 1400);
    return () => window.clearInterval(timer);
  }, []);

  const villagerPositions = useMemo(() => {
    return zoneVillagers.map((v) => {
      const idx = patrolTick % v.patrol.length;
      return {
        ...v,
        x: v.patrol[idx].x,
        y: v.patrol[idx].y,
      };
    });
  }, [zoneVillagers, patrolTick]);

  // Check whether a tile is walkable (Zone 1 river on col 4 except bridge at rows 5-6)
  const isTileWalkable = useCallback(
    (x: number, y: number) => {
      if (x < 1 || x >= COLS - 1 || y < 1 || y >= ROWS - 1) return false;
      if (activeZoneId === 1 && x === 4 && y !== 5 && y !== 6) return false;
      return true;
    },
    [activeZoneId]
  );

  // Find nearby interactable NPC or villager
  const nearbyQuestion = useMemo(() => {
    return zoneQuestions.find(
      (q) => Math.abs(q.mapX - playerPos.x) + Math.abs(q.mapY - playerPos.y) <= 2
    );
  }, [zoneQuestions, playerPos]);

  const nearbyVillager = useMemo(() => {
    return villagerPositions.find(
      (v) => Math.abs(v.x - playerPos.x) + Math.abs(v.y - playerPos.y) <= 1
    );
  }, [villagerPositions, playerPos]);

  const movePlayer = useCallback(
    (dx: number, dy: number) => {
      if (dx < 0) setFacingLeft(true);
      if (dx > 0) setFacingLeft(false);

      const nx = playerPos.x + dx;
      const ny = playerPos.y + dy;

      const hitNpc = zoneQuestions.find((q) => q.mapX === nx && q.mapY === ny);
      if (hitNpc) {
        pixelSound.playTalk();
        onInteractQuestion(hitNpc);
        return;
      }

      const hitVillager = villagerPositions.find((v) => v.x === nx && v.y === ny);
      if (hitVillager) {
        pixelSound.playTalk();
        const line = hitVillager.lines[patrolTick % hitVillager.lines.length];
        setTownBanner({
          speakerName: hitVillager.name,
          speakerRole: hitVillager.role,
          sprite: hitVillager.sprite,
          text: line,
        });
        return;
      }

      if (!isTileWalkable(nx, ny)) return;
      pixelSound.playStep();
      setTownBanner(null);
      setPlayerPos({ x: nx, y: ny });
    },
    [playerPos, isTileWalkable, onInteractQuestion, patrolTick, villagerPositions, zoneQuestions]
  );

  const handleInteractButton = useCallback(() => {
    if (nearbyQuestion) {
      pixelSound.playTalk();
      onInteractQuestion(nearbyQuestion);
      return;
    }
    if (nearbyVillager) {
      pixelSound.playTalk();
      const line = nearbyVillager.lines[patrolTick % nearbyVillager.lines.length];
      setTownBanner({
        speakerName: nearbyVillager.name,
        speakerRole: nearbyVillager.role,
        sprite: nearbyVillager.sprite,
        text: line,
      });
    }
  }, [nearbyQuestion, nearbyVillager, onInteractQuestion, patrolTick]);

  // Keyboard controls (WASD / Arrows + Space/Enter to talk)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        movePlayer(0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        movePlayer(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        movePlayer(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        movePlayer(1, 0);
      } else if (e.key === ' ' || e.key === 'Enter') {
        if (nearbyQuestion || nearbyVillager) {
          e.preventDefault();
          handleInteractButton();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [movePlayer, nearbyQuestion, nearbyVillager, handleInteractButton]);

  const handleClickNpc = (q: QuizQuestion) => {
    const standX = Math.max(1, Math.min(COLS - 2, q.mapX));
    const standY = Math.min(ROWS - 2, q.mapY + 1);
    setFacingLeft(q.mapX < playerPos.x);
    if (isTileWalkable(standX, standY)) {
      setPlayerPos({ x: standX, y: standY });
    }
    pixelSound.playTalk();
    onInteractQuestion(q);
  };

  const handleClickVillager = (v: StrollingVillager & { x: number; y: number }) => {
    setFacingLeft(v.x < playerPos.x);
    const targetX = Math.max(1, v.x - 1);
    if (isTileWalkable(targetX, v.y)) {
      setPlayerPos({ x: targetX, y: v.y });
    }
    pixelSound.playTalk();
    const line = v.lines[patrolTick % v.lines.length];
    setTownBanner({
      speakerName: v.name,
      speakerRole: v.role,
      sprite: v.sprite,
      text: line,
    });
  };

  const handleClickFloorTile = (x: number, y: number) => {
    if (!isTileWalkable(x, y)) return;
    setFacingLeft(x < playerPos.x);
    setPlayerPos({ x, y });
    pixelSound.playStep();
    setTownBanner(null);
  };

  const getZoneStats = (zId: 1 | 2 | 3) => {
    const qs = QUIZ_QUESTIONS.filter((q) => q.zoneId === zId);
    const answered = qs.filter((q) => Boolean(answers[q.id])).length;
    const correct = qs.filter((q) => answers[q.id]?.isCorrect).length;
    const completed = answered === qs.length;
    const passed = completed && correct >= STAGE_PASS_THRESHOLD;
    return { answered, correct, completed, passed };
  };

  const currentStats = getZoneStats(activeZoneId);

  const getTileClass = (x: number, y: number) => {
    const isBorder = x === 0 || x === COLS - 1 || y === 0 || y === ROWS - 1;
    if (isBorder) {
      return activeZoneId === 3 ? 'bg-[#57534E]' : 'bg-[#3D6B35]';
    }
    const isMainRoad = y === 5 || y === 6;
    const isPlazaPath =
      (y >= 2 && y <= 6 && (x === 2 || x === 6 || x === 10 || x === 13)) ||
      (y === 7 && x === 13);

    if (activeZoneId === 1 && x === 4) {
      if (isMainRoad) return 'bg-[#B47B44]';
      return (x + y) % 2 === 0 ? 'bg-[#3B82F6]' : 'bg-[#60A5FA]';
    }

    if (isMainRoad || isPlazaPath) {
      return (x + y) % 2 === 0 ? 'bg-[#E5D2AA]' : 'bg-[#DEC89B]';
    }

    if (activeZoneId === 1) return (x + y) % 2 === 0 ? 'bg-[#6EA85C]' : 'bg-[#659E54]';
    if (activeZoneId === 2) return (x + y) % 2 === 0 ? 'bg-[#73A365]' : 'bg-[#6A995D]';
    return (x + y) % 2 === 0 ? 'bg-[#A39E8C]' : 'bg-[#999482]';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Zone Switcher Bar (3 Stages, 3/5 Pass Rule) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GAME_ZONES.map((z) => {
          const st = getZoneStats(z.id);
          const isActive = z.id === activeZoneId;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onSelectZone(z.id);
              }}
              className={`pixel-btn text-left p-4 cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#FFF7D6] text-[#1E1B18]'
                  : 'bg-[#FFFDF5] text-[#44403C] hover:bg-[#FAF4E4]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-pixel text-base font-bold text-[#1E1B18]">
                  {z.title}
                </span>
                <span className="inline-flex items-center gap-0.5" aria-label={`難度 ${z.stars} 星`}>
                  {Array.from({ length: z.stars }).map((_, i) => (
                    <PixelStarIcon key={i} filled size={13} />
                  ))}
                </span>
              </div>
              <p className="text-xs text-[#57534E] mt-1">{z.gradeLabel}</p>
              <div className="mt-2.5 flex items-center justify-between text-xs font-mono tabular-nums">
                <span
                  className={`font-bold ${
                    st.passed
                      ? 'text-[#15803D]'
                      : st.completed
                      ? 'text-[#B45309]'
                      : 'text-[#1E1B18]'
                  }`}
                >
                  {st.passed
                    ? `✓ 挑戰成功 (${st.correct}/5)`
                    : st.completed
                    ? `未達 3 題 (${st.correct}/5)`
                    : `已答啱 ${st.correct}/5（3題過關）`}
                </span>
                <span className="text-[#78716C]">{isActive ? '▶ 目前區域' : '切換'}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Complete Quick Banner if all 5 questions in this zone are already done */}
      {currentStats.completed && (
        <div
          className={`pixel-box p-4 flex flex-wrap items-center justify-between gap-3 ${
            currentStats.passed ? 'bg-[#DCFCE7]' : 'bg-[#FEF3C7]'
          }`}
        >
          <p className="text-sm font-pixel font-bold text-[#1E1B18]">
            {currentStats.passed
              ? `${zoneInfo.title} 5 題已完成（答啱 ${currentStats.correct}/5 題，挑戰成功！）`
              : `${zoneInfo.title} 5 題已完成（答啱 ${currentStats.correct}/5 題，未達 3 題過關線）`}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                pixelSound.playTalk();
                onOpenStageResult(activeZoneId);
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-pixel font-bold bg-[#15803D] text-white hover:bg-[#166534] cursor-pointer whitespace-nowrap"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>查看本關結果／下一關</span>
            </button>
            <button
              type="button"
              onClick={() => {
                pixelSound.playStep();
                onReplayStage(activeZoneId);
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-pixel font-bold bg-[#FFFDF5] text-[#1E1B18] hover:bg-[#FAF3E0] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重玩本關</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Two-Zone Game Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 2D Interactive Pixel Village Canvas (Left 8 cols) */}
        <section className="lg:col-span-8 pixel-box p-3 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-[#1E1B18]/15">
            <div>
              <h2 className="font-pixel text-lg font-bold text-[#1E1B18]">{zoneInfo.title}</h2>
              <p className="text-xs text-[#57534E] mt-0.5">
                完成本區 5 題並答啱至少 3 題即挑戰成功！點擊地圖上的人物即可開始。
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-[#15803D] tabular-nums whitespace-nowrap shrink-0">
              本關：{currentStats.correct} / 5 題答啱
            </span>
          </div>

          {/* 16x10 Interactive 2D Pixel Grid Map */}
          <div
            className="relative w-full aspect-[16/10] border-3 border-[#1E1B18] overflow-hidden select-none bg-[#3D6B35]"
            role="application"
            aria-label={`${zoneInfo.title} 2D 像素互動地圖`}
          >
            {/* Floor Tiles Layer */}
            <div
              className="grid w-full h-full"
              style={{
                gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: ROWS * COLS }).map((_, index) => {
                const x = index % COLS;
                const y = Math.floor(index / COLS);
                const isBorder = x === 0 || x === COLS - 1 || y === 0 || y === ROWS - 1;
                const isLanternTile = y === 4 && (x === 3 || x === 8 || x === 12) && !isBorder;
                const isFlowerTile =
                  activeZoneId !== 3 &&
                  ((x === 1 && y === 7) || (x === 8 && y === 8) || (x === 11 && y === 7));

                return (
                  <button
                    key={`${x}-${y}`}
                    type="button"
                    tabIndex={-1}
                    onClick={() => handleClickFloorTile(x, y)}
                    className={`relative w-full h-full border-[0.5px] border-black/5 focus:outline-none ${getTileClass(
                      x,
                      y
                    )} ${isTileWalkable(x, y) ? 'cursor-pointer hover:brightness-105' : 'cursor-default'}`}
                    aria-label={`地圖格 ${x},${y}`}
                  >
                    {isBorder && (x + y) % 2 === 0 && (
                      <span
                        className="absolute inset-1 flex items-center justify-center pointer-events-none"
                        aria-hidden="true"
                      >
                        {activeZoneId === 3 ? (
                          <span className="w-3/4 h-3/4 bg-[#78716C] border border-[#292524]" />
                        ) : (
                          <span className="w-3/4 h-3/4 bg-[#264D21] border border-[#173314]" />
                        )}
                      </span>
                    )}

                    {isLanternTile && (
                      <span
                        className="absolute inset-x-1/3 top-1 bottom-1 bg-[#D93829] border border-[#1E1B18] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}

                    {isFlowerTile && (
                      <span
                        className="absolute left-1/3 top-1/3 w-2 h-2 bg-[#FEF08A] border border-[#CA8A04] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Historical Quest NPCs Layer */}
            {zoneQuestions.map((q, idx) => {
              const ans = answers[q.id];
              const isCleared = Boolean(ans?.isCorrect);
              const isWrong = Boolean(ans && !ans.isCorrect);

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleClickNpc(q)}
                  style={{
                    left: `${(q.mapX / COLS) * 100}%`,
                    top: `${(q.mapY / ROWS) * 100}%`,
                    width: `${(1 / COLS) * 100}%`,
                    height: `${(1 / ROWS) * 100}%`,
                  }}
                  className="absolute z-10 flex flex-col items-center justify-center group cursor-pointer focus-visible:ring-2 focus-visible:ring-[#D93829]"
                  title={`點擊與 ${q.npcName} 對話（本關第 ${idx + 1} 題）`}
                >
                  <span
                    className={`absolute -top-6 px-1.5 py-0.5 text-[10px] sm:text-xs font-pixel font-bold border-2 border-[#1E1B18] shadow-[2px_2px_0_#1E1B18] whitespace-nowrap animate-pixel-float ${
                      isCleared
                        ? 'bg-[#15803D] text-white'
                        : isWrong
                        ? 'bg-[#78716C] text-white'
                        : 'bg-[#D93829] text-white'
                    }`}
                  >
                    {isCleared ? '✓ 答啱' : isWrong ? '✗ 已答' : `! 第${idx + 1}題`}
                  </span>

                  <div className="animate-pixel-bob group-hover:scale-110 transition-transform">
                    <PixelCharacterSprite character={q.npcSprite} size={42} />
                  </div>

                  <span className="mt-0.5 px-1.5 py-0.5 bg-[#1E1B18]/85 text-[#FFFDF5] text-[10px] font-pixel whitespace-nowrap leading-none">
                    {q.npcName}
                  </span>
                </button>
              );
            })}

            {/* Strolling Pixel Townsfolk Layer */}
            {villagerPositions.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => handleClickVillager(v)}
                style={{
                  left: `${(v.x / COLS) * 100}%`,
                  top: `${(v.y / ROWS) * 100}%`,
                  width: `${(1 / COLS) * 100}%`,
                  height: `${(1 / ROWS) * 100}%`,
                }}
                className="absolute z-10 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer group"
                title={`點擊同 ${v.name} 傾計`}
              >
                <div className="animate-pixel-bob group-hover:scale-110 transition-transform">
                  <PixelCharacterSprite character={v.sprite} size={36} />
                </div>
                <span className="px-1 bg-[#FFFDF5]/90 border border-[#1E1B18] text-[#1E1B18] text-[9px] font-pixel whitespace-nowrap leading-tight">
                  {v.name}
                </span>
              </button>
            ))}

            {/* Player Character Sprite */}
            <div
              style={{
                left: `${(playerPos.x / COLS) * 100}%`,
                top: `${(playerPos.y / ROWS) * 100}%`,
                width: `${(1 / COLS) * 100}%`,
                height: `${(1 / ROWS) * 100}%`,
              }}
              className="absolute z-20 flex flex-col items-center justify-center pointer-events-none transition-all duration-150"
            >
              <span className="absolute -top-4 px-1 bg-[#2563EB] text-white text-[9px] font-pixel border border-[#1E1B18] whitespace-nowrap">
                你
              </span>
              <PixelCharacterSprite character="player" size={42} flipX={facingLeft} />
            </div>
          </div>

          {/* RPG Dialogue Strip */}
          <div className="p-3.5 bg-[#FAF3E0] border-2 border-[#1E1B18] min-h-[74px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {townBanner ? (
              <div className="flex items-center gap-3">
                <div className="p-1 bg-[#FFFDF5] border-2 border-[#1E1B18] shrink-0">
                  <PixelCharacterSprite character={townBanner.sprite} size={40} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-pixel font-bold text-[#92400E]">
                    {townBanner.speakerName} · {townBanner.speakerRole}
                  </p>
                  <p className="text-sm text-[#1E1B18] leading-snug">{townBanner.text}</p>
                </div>
              </div>
            ) : nearbyQuestion ? (
              <div className="flex items-center gap-3">
                <div className="p-1 bg-[#FFFDF5] border-2 border-[#1E1B18] shrink-0">
                  <PixelCharacterSprite character={nearbyQuestion.npcSprite} size={40} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-pixel font-bold text-[#B91C1C]">
                    附近人物：{nearbyQuestion.npcName}
                  </p>
                  <p className="text-sm text-[#1E1B18] leading-snug">
                    {nearbyQuestion.npcGreeting}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="p-1 bg-[#FFFDF5] border-2 border-[#1E1B18] shrink-0">
                  <PixelCharacterSprite character="guide" size={40} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-pixel font-bold text-[#1E1B18]">阿墨小書靈</p>
                  <p className="text-sm text-[#44403C] leading-snug">
                    用方向鍵散步，或者直接點擊地圖上帶有紅色「!」的歷史人物開始答題！
                  </p>
                </div>
              </div>
            )}

            {(nearbyQuestion || nearbyVillager) && (
              <button
                type="button"
                onClick={handleInteractButton}
                className="pixel-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-pixel font-bold text-white bg-[#D93829] hover:bg-[#B91C1C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{nearbyQuestion ? '開始答題' : '傾下計'}</span>
              </button>
            )}
          </div>
        </section>

        {/* Right Side Panel (4 cols): Zone NPC Quest List + Touch D-Pad */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Zone NPC Quest Roster */}
          <div className="pixel-box p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b-2 border-[#1E1B18]/15">
              <h3 className="font-pixel text-base font-bold text-[#1E1B18]">本關 5 位人物</h3>
              <span className="text-xs text-[#57534E]">點擊直接答題</span>
            </div>

            <div className="space-y-2">
              {zoneQuestions.map((q, idx) => {
                const ans = answers[q.id];
                const isCorrect = ans?.isCorrect;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleClickNpc(q)}
                    className={`w-full flex items-center justify-between gap-2.5 p-2.5 border-2 border-[#1E1B18] text-left transition-colors cursor-pointer ${
                      isCorrect
                        ? 'bg-[#ECFDF5] hover:bg-[#D1FAE5]'
                        : ans
                        ? 'bg-[#F5F5F4] hover:bg-[#E7E5E4]'
                        : 'bg-[#FFFDF5] hover:bg-[#FAF3E0]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="bg-white border border-[#1E1B18] p-0.5 shrink-0">
                        <PixelCharacterSprite character={q.npcSprite} size={32} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-pixel font-bold text-[#1E1B18] truncate">
                          第 {idx + 1} 題・{q.npcName}
                        </p>
                        <p className="text-xs text-[#57534E] truncate">
                          {q.era} · {q.category}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-pixel font-bold shrink-0 whitespace-nowrap ${
                        isCorrect
                          ? 'text-[#15803D]'
                          : ans
                          ? 'text-[#57534E]'
                          : 'text-[#D93829]'
                      }`}
                    >
                      {isCorrect ? '✓ 答啱' : ans ? '已作答' : '挑戰 ▶'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Retro D-Pad Controls for Touch / Mouse Players */}
          <div className="pixel-box p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-pixel text-sm font-bold text-[#1E1B18]">方向控制板</h3>
              <span className="text-[11px] text-[#57534E]">支援方向鍵 / WASD</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="grid grid-cols-3 gap-1.5 w-32">
                <div />
                <button
                  type="button"
                  onClick={() => movePlayer(0, -1)}
                  aria-label="向上行"
                  className="pixel-btn h-10 bg-[#FAF3E0] hover:bg-[#FDE68A] flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4 text-[#1E1B18]" />
                </button>
                <div />
                <button
                  type="button"
                  onClick={() => movePlayer(-1, 0)}
                  aria-label="向左行"
                  className="pixel-btn h-10 bg-[#FAF3E0] hover:bg-[#FDE68A] flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#1E1B18]" />
                </button>
                <button
                  type="button"
                  onClick={() => movePlayer(0, 1)}
                  aria-label="向下行"
                  className="pixel-btn h-10 bg-[#FAF3E0] hover:bg-[#FDE68A] flex items-center justify-center cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4 text-[#1E1B18]" />
                </button>
                <button
                  type="button"
                  onClick={() => movePlayer(1, 0)}
                  aria-label="向右行"
                  className="pixel-btn h-10 bg-[#FAF3E0] hover:bg-[#FDE68A] flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4 text-[#1E1B18]" />
                </button>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <button
                  type="button"
                  disabled={!nearbyQuestion && !nearbyVillager}
                  onClick={handleInteractButton}
                  className="pixel-btn py-2.5 px-3 text-xs font-pixel font-bold bg-[#D93829] text-white disabled:bg-[#E7E5E4] disabled:text-[#78716C] disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  A 鍵・對話
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pixelSound.playStep();
                    onReplayStage(activeZoneId);
                  }}
                  className="pixel-btn py-2 px-3 text-xs font-pixel font-bold bg-[#FAF3E0] text-[#1E1B18] hover:bg-[#FEF3C7] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重玩本關</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
