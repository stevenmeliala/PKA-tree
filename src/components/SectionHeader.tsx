interface SectionHeaderProps {
  title: string;
  isFirst: boolean;
}

export function SectionHeader({ title, isFirst }: SectionHeaderProps) {
  return (
    <div className={isFirst ? '' : 'pt-[var(--link-gap)]'}>
      <h2 className="text-center text-[14px] font-bold leading-normal text-[var(--body-text)] sm:text-[16px]">
        {title}
      </h2>
    </div>
  );
}
