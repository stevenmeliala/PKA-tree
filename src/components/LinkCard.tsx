import type { LinkItem, ShareTarget } from '../types/profile';
import { LinkPresetIcon, MoreDotsVerticalIcon } from './Icons';

interface LinkCardProps {
  item: LinkItem;
  onShare: (target: ShareTarget) => void;
}

export function LinkCard({ item, onShare }: LinkCardProps) {
  const hasImage = item.iconType === 'image' && Boolean(item.thumbnailUrl);
  const hasPresetIcon = item.iconType !== 'none' && item.iconType !== 'image';

  return (
    <div className="link-card group relative grid grid-cols-[minmax(0,1fr)]">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-16 w-full items-center justify-center rounded-[var(--button-style-radius)] px-16 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
      >
        {(hasImage || hasPresetIcon) && (
          <span
            aria-hidden="true"
            className="link-card-thumb absolute bottom-2 left-2 top-2 flex h-12 w-12 items-center justify-center overflow-hidden text-[var(--button-style-text)]"
          >
            {hasImage ? (
              <img
                src={item.thumbnailUrl}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <LinkPresetIcon iconType={item.iconType} />
            )}
          </span>
        )}

        <span className="line-clamp-2 w-full text-balance text-center text-[14px] font-medium leading-[1.2] tracking-[-0.2px] text-[var(--button-style-text)] [overflow-wrap:anywhere] sm:text-[16px]">
          {item.title}
        </span>
      </a>

      <button
        type="button"
        aria-label={`Share ${item.title}`}
        onClick={() =>
          onShare({
            title: item.title,
            url: item.url || window.location.href,
            subtitle: 'Share this link',
          })
        }
        className="absolute right-3 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-xl text-[var(--button-style-text)] opacity-50 transition hover:bg-[var(--action-hover)] hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
      >
        <MoreDotsVerticalIcon />
      </button>
    </div>
  );
}
