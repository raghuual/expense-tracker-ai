import { Category, CATEGORY_BG, CATEGORY_ICONS } from '@/lib/types';

interface Props {
  category: Category;
  showIcon?: boolean;
  size?: 'sm' | 'md';
}

export default function CategoryBadge({ category, showIcon = true, size = 'md' }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full ${CATEGORY_BG[category]} ${
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      {showIcon && <span>{CATEGORY_ICONS[category]}</span>}
      {category}
    </span>
  );
}
