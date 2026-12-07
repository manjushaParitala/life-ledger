import { StyledChip } from './styles';

export { ChipRow } from './styles';

export interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

/** Toggle chip for filter rows: lavender when active. */
export function FilterChip({
  label,
  active,
  onClick,
}: Readonly<FilterChipProps>) {
  return (
    <StyledChip
      label={label}
      active={active}
      onClick={onClick}
      aria-pressed={active}
    />
  );
}

export default FilterChip;
