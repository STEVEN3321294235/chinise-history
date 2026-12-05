import { SpriteCharacterId } from '../data/questions';

interface SpritePalette {
  hat?: string;
  hatAccent?: string;
  hair: string;
  skin: string;
  robe: string;
  robeTrim: string;
  prop?: 'scroll' | 'fan' | 'staff' | 'compass' | 'paper' | 'sword' | 'zongzi' | 'banner' | 'brush' | 'none';
  hatStyle?: 'bun' | 'emperor' | 'scholar' | 'official' | 'monk' | 'phoenix' | 'straw' | 'general' | 'elder' | 'bandana';
  beard?: boolean;
  blush?: boolean;
}

const SPRITE_CONFIGS: Record<SpriteCharacterId, SpritePalette> = {
  player: {
    hair: '#221C24',
    skin: '#FAD3B2',
    robe: '#2563EB',
    robeTrim: '#FBBF24',
    hat: '#1E3A8A',
    hatAccent: '#FDE047',
    hatStyle: 'bun',
    prop: 'scroll',
    blush: true,
  },
  guide: {
    hair: '#1E1B18',
    skin: '#FFF3D6',
    robe: '#D93829',
    robeTrim: '#FACC15',
    hat: '#D93829',
    hatAccent: '#FDE047',
    hatStyle: 'scholar',
    prop: 'brush',
    blush: true,
  },
  quyuan: {
    hair: '#27272A',
    skin: '#F5CBA7',
    robe: '#0F766E',
    robeTrim: '#E2E8F0',
    hat: '#134E4A',
    hatAccent: '#FACC15',
    hatStyle: 'scholar',
    prop: 'scroll',
    beard: true,
  },
  captain: {
    hair: '#44403C',
    skin: '#E6B58A',
    robe: '#1D4ED8',
    robeTrim: '#F59E0B',
    hat: '#D97706',
    hatAccent: '#92400E',
    hatStyle: 'straw',
    prop: 'compass',
    beard: true,
  },
  xuanzang: {
    hair: '#F5CBA7',
    skin: '#F8D4B4',
    robe: '#C2410C',
    robeTrim: '#FACC15',
    hat: '#DC2626',
    hatAccent: '#FDE047',
    hatStyle: 'monk',
    prop: 'staff',
  },
  qinshihuang: {
    hair: '#18181B',
    skin: '#F3C6A5',
    robe: '#1F1A24',
    robeTrim: '#EAB308',
    hat: '#18181B',
    hatAccent: '#FACC15',
    hatStyle: 'emperor',
    prop: 'sword',
    beard: true,
  },
  historian: {
    hair: '#3F3F46',
    skin: '#F5CBA7',
    robe: '#6D4C41',
    robeTrim: '#FDE68A',
    hat: '#4E342E',
    hatAccent: '#EAB308',
    hatStyle: 'scholar',
    prop: 'scroll',
  },
  zhugeliang: {
    hair: '#1E1B18',
    skin: '#F8D6BA',
    robe: '#E2E8F0',
    robeTrim: '#1E293B',
    hat: '#1E293B',
    hatAccent: '#94A3B8',
    hatStyle: 'scholar',
    prop: 'fan',
    beard: true,
  },
  cailun: {
    hair: '#292524',
    skin: '#F5CBA7',
    robe: '#7C2D12',
    robeTrim: '#FDE68A',
    hat: '#431407',
    hatAccent: '#F59E0B',
    hatStyle: 'official',
    prop: 'paper',
  },
  wuzetian: {
    hair: '#18181B',
    skin: '#FCE0C8',
    robe: '#B91C1C',
    robeTrim: '#FACC15',
    hat: '#EAB308',
    hatAccent: '#EF4444',
    hatStyle: 'phoenix',
    prop: 'scroll',
    blush: true,
  },
  zhenghe: {
    hair: '#1F2937',
    skin: '#EAB996',
    robe: '#0369A1',
    robeTrim: '#FACC15',
    hat: '#1E293B',
    hatAccent: '#F59E0B',
    hatStyle: 'official',
    prop: 'compass',
  },
  elder: {
    hair: '#E5E7EB',
    skin: '#F3C9A8',
    robe: '#4D7C0F',
    robeTrim: '#FEF08A',
    hat: '#365314',
    hatAccent: '#FACC15',
    hatStyle: 'elder',
    prop: 'staff',
    beard: true,
  },
  zhangqian: {
    hair: '#27272A',
    skin: '#E8B892',
    robe: '#B45309',
    robeTrim: '#FEF3C7',
    hat: '#78350F',
    hatAccent: '#FACC15',
    hatStyle: 'bandana',
    prop: 'banner',
    beard: true,
  },
  simaqian: {
    hair: '#27272A',
    skin: '#F5CBA7',
    robe: '#334155',
    robeTrim: '#CBD5E1',
    hat: '#1E293B',
    hatAccent: '#E2E8F0',
    hatStyle: 'scholar',
    prop: 'brush',
    beard: true,
  },
  xiangyu: {
    hair: '#18181B',
    skin: '#E5B28C',
    robe: '#3F3F46',
    robeTrim: '#DC2626',
    hat: '#52525B',
    hatAccent: '#EF4444',
    hatStyle: 'general',
    prop: 'sword',
  },
  examiner: {
    hair: '#27272A',
    skin: '#F5CBA7',
    robe: '#991B1B',
    robeTrim: '#FDE047',
    hat: '#18181B',
    hatAccent: '#FACC15',
    hatStyle: 'official',
    prop: 'brush',
    beard: true,
  },
  taizong: {
    hair: '#18181B',
    skin: '#F5CBA7',
    robe: '#CA8A04',
    robeTrim: '#991B1B',
    hat: '#18181B',
    hatAccent: '#FDE047',
    hatStyle: 'emperor',
    prop: 'scroll',
    beard: true,
  },
  villager_zongzi: {
    hair: '#292524',
    skin: '#FAD3B2',
    robe: '#15803D',
    robeTrim: '#FEF08A',
    hat: '#B91C1C',
    hatAccent: '#FDE047',
    hatStyle: 'bandana',
    prop: 'zongzi',
    blush: true,
  },
  villager_child: {
    hair: '#1E1B18',
    skin: '#FCE0C8',
    robe: '#EA580C',
    robeTrim: '#FEF08A',
    hat: '#EA580C',
    hatAccent: '#FDE047',
    hatStyle: 'bun',
    prop: 'none',
    blush: true,
  },
  villager_scholar: {
    hair: '#1E1B18',
    skin: '#FAD3B2',
    robe: '#0284C7',
    robeTrim: '#E0F2FE',
    hat: '#0369A1',
    hatAccent: '#FDE047',
    hatStyle: 'scholar',
    prop: 'scroll',
  },
  villager_merchant: {
    hair: '#3F2E21',
    skin: '#E6B58A',
    robe: '#9333EA',
    robeTrim: '#FDE047',
    hat: '#6B21A8',
    hatAccent: '#FACC15',
    hatStyle: 'bandana',
    prop: 'banner',
  },
};

interface PixelCharacterSpriteProps {
  character: SpriteCharacterId;
  size?: number;
  className?: string;
  flipX?: boolean;
}

export function PixelCharacterSprite({
  character,
  size = 44,
  className = '',
  flipX = false,
}: PixelCharacterSpriteProps) {
  const c = SPRITE_CONFIGS[character];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated select-none ${className}`}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Subtle ground shadow */}
      <rect x="4" y="14" width="8" height="2" fill="#1E1B18" fillOpacity="0.28" />

      {/* Hat / Hair Top */}
      {c.hatStyle === 'emperor' && (
        <>
          <rect x="2" y="1" width="12" height="2" fill={c.hat} />
          <rect x="3" y="3" width="1" height="2" fill={c.hatAccent} />
          <rect x="6" y="3" width="1" height="2" fill={c.hatAccent} />
          <rect x="9" y="3" width="1" height="2" fill={c.hatAccent} />
          <rect x="12" y="3" width="1" height="2" fill={c.hatAccent} />
          <rect x="4" y="2" width="8" height="2" fill={c.hat} />
        </>
      )}
      {c.hatStyle === 'official' && (
        <>
          <rect x="1" y="2" width="14" height="1" fill={c.hat} />
          <rect x="4" y="1" width="8" height="3" fill={c.hat} />
          <rect x="7" y="2" width="2" height="1" fill={c.hatAccent} />
        </>
      )}
      {c.hatStyle === 'scholar' && (
        <>
          <rect x="5" y="1" width="6" height="3" fill={c.hat} />
          <rect x="4" y="3" width="8" height="1" fill={c.hat} />
          <rect x="7" y="2" width="2" height="1" fill={c.hatAccent} />
        </>
      )}
      {c.hatStyle === 'phoenix' && (
        <>
          <rect x="4" y="1" width="8" height="2" fill={c.hat} />
          <rect x="5" y="0" width="2" height="1" fill={c.hatAccent} />
          <rect x="9" y="0" width="2" height="1" fill={c.hatAccent} />
          <rect x="7" y="1" width="2" height="1" fill={c.hatAccent} />
          <rect x="4" y="3" width="8" height="1" fill={c.hair} />
        </>
      )}
      {c.hatStyle === 'straw' && (
        <>
          <rect x="5" y="1" width="6" height="1" fill={c.hat} />
          <rect x="2" y="2" width="12" height="2" fill={c.hat} />
          <rect x="4" y="3" width="8" height="1" fill={c.hatAccent} />
        </>
      )}
      {c.hatStyle === 'monk' && (
        <>
          <rect x="5" y="2" width="6" height="2" fill={c.skin} />
          <rect x="6" y="3" width="1" height="1" fill="#A16207" />
          <rect x="9" y="3" width="1" height="1" fill="#A16207" />
        </>
      )}
      {c.hatStyle === 'general' && (
        <>
          <rect x="6" y="0" width="4" height="2" fill={c.hatAccent} />
          <rect x="4" y="2" width="8" height="2" fill={c.hat} />
          <rect x="7" y="2" width="2" height="1" fill="#FACC15" />
        </>
      )}
      {c.hatStyle === 'elder' && (
        <>
          <rect x="4" y="1" width="8" height="2" fill={c.hat} />
          <rect x="7" y="2" width="2" height="1" fill={c.hatAccent} />
          <rect x="4" y="3" width="8" height="1" fill={c.hair} />
        </>
      )}
      {c.hatStyle === 'bandana' && (
        <>
          <rect x="4" y="2" width="8" height="2" fill={c.hat} />
          <rect x="5" y="2" width="6" height="1" fill={c.hatAccent} />
          <rect x="12" y="3" width="2" height="1" fill={c.hat} />
        </>
      )}
      {c.hatStyle === 'bun' && (
        <>
          <rect x="6" y="1" width="4" height="2" fill={c.hair} />
          <rect x="6" y="2" width="4" height="1" fill={c.hatAccent} />
          <rect x="4" y="3" width="8" height="1" fill={c.hair} />
        </>
      )}

      {/* Face & Side Hair */}
      <rect x="4" y="4" width="1" height="4" fill={c.hair} />
      <rect x="11" y="4" width="1" height="4" fill={c.hair} />
      <rect x="5" y="4" width="6" height="4" fill={c.skin} />

      {/* Eyes */}
      <rect x="6" y="5" width="1" height="2" fill="#18181B" />
      <rect x="9" y="5" width="1" height="2" fill="#18181B" />

      {/* Cute Blush or Beard */}
      {c.blush && (
        <>
          <rect x="5" y="6" width="1" height="1" fill="#F472B6" fillOpacity="0.65" />
          <rect x="10" y="6" width="1" height="1" fill="#F472B6" fillOpacity="0.65" />
        </>
      )}
      {c.beard && (
        <>
          <rect x="6" y="7" width="4" height="1" fill={c.hair} />
          <rect x="7" y="8" width="2" height="2" fill={c.hair} />
        </>
      )}

      {/* Robe Body */}
      <rect x="4" y="8" width="8" height="5" fill={c.robe} />
      <rect x="3" y="9" width="1" height="3" fill={c.robe} />
      <rect x="12" y="9" width="1" height="3" fill={c.robe} />
      {/* Sash / Robe Trim */}
      <rect x="7" y="8" width="2" height="5" fill={c.robeTrim} />
      <rect x="4" y="11" width="8" height="1" fill={c.robeTrim} />

      {/* Hands */}
      <rect x="3" y="11" width="1" height="1" fill={c.skin} />
      <rect x="12" y="11" width="1" height="1" fill={c.skin} />

      {/* Shoes */}
      <rect x="5" y="13" width="2" height="2" fill="#1E1B18" />
      <rect x="9" y="13" width="2" height="2" fill="#1E1B18" />

      {/* Iconic Handheld Props */}
      {c.prop === 'scroll' && (
        <>
          <rect x="13" y="8" width="2" height="4" fill="#FEF3C7" />
          <rect x="13" y="8" width="2" height="1" fill="#92400E" />
          <rect x="13" y="11" width="2" height="1" fill="#92400E" />
        </>
      )}
      {c.prop === 'fan' && (
        <>
          <rect x="13" y="7" width="3" height="3" fill="#FFFFFF" />
          <rect x="13" y="10" width="1" height="2" fill="#78350F" />
        </>
      )}
      {c.prop === 'staff' && (
        <>
          <rect x="14" y="4" width="1" height="10" fill="#92400E" />
          <rect x="13" y="3" width="3" height="2" fill="#FACC15" />
        </>
      )}
      {c.prop === 'compass' && (
        <>
          <rect x="13" y="9" width="3" height="3" fill="#B45309" />
          <rect x="14" y="10" width="1" height="1" fill="#EF4444" />
        </>
      )}
      {c.prop === 'paper' && (
        <>
          <rect x="13" y="8" width="3" height="4" fill="#FFFFFF" />
          <rect x="14" y="9" width="1" height="2" fill="#94A3B8" />
        </>
      )}
      {c.prop === 'sword' && (
        <>
          <rect x="14" y="4" width="1" height="6" fill="#CBD5E1" />
          <rect x="13" y="10" width="3" height="1" fill="#FACC15" />
          <rect x="14" y="11" width="1" height="2" fill="#78350F" />
        </>
      )}
      {c.prop === 'zongzi' && (
        <>
          <rect x="13" y="9" width="3" height="3" fill="#16A34A" />
          <rect x="14" y="9" width="1" height="3" fill="#FEF08A" />
        </>
      )}
      {c.prop === 'banner' && (
        <>
          <rect x="14" y="3" width="1" height="11" fill="#78350F" />
          <rect x="11" y="3" width="3" height="3" fill="#DC2626" />
          <rect x="12" y="4" width="1" height="1" fill="#FACC15" />
        </>
      )}
      {c.prop === 'brush' && (
        <>
          <rect x="14" y="5" width="1" height="7" fill="#D97706" />
          <rect x="14" y="4" width="1" height="2" fill="#18181B" />
        </>
      )}
    </svg>
  );
}

export function PixelStarIcon({ filled = true, size = 16 }: { filled?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="pixelated inline-block shrink-0"
      aria-hidden="true"
    >
      <rect x="5" y="1" width="2" height="10" fill={filled ? '#FACC15' : '#D4D4D8'} />
      <rect x="1" y="5" width="10" height="2" fill={filled ? '#FACC15' : '#D4D4D8'} />
      <rect x="3" y="3" width="6" height="6" fill={filled ? '#EAB308' : '#A1A1AA'} />
      <rect x="4" y="4" width="4" height="4" fill={filled ? '#FEF08A' : '#E4E4E7'} />
    </svg>
  );
}
