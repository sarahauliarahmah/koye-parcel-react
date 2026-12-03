import { ICONS } from '../data/icons.js';

export default function Icon({ name, size = 20, color = 'currentColor', fill = 'none', className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}
    />
  );
}
