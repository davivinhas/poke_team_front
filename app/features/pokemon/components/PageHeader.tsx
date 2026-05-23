interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-1.5 lg:gap-2">
      <h1 className="text-[26px] lg:text-3xl font-semibold text-[#1A1918] tracking-tight">
        {title}
      </h1>
      <p className="text-sm lg:text-base font-medium text-[#6D6C6A]">
        {subtitle}
      </p>
    </div>
  );
}
