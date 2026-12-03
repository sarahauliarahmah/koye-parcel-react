import Icon from './Icon.jsx';

export default function Stars({ value = 5, size = 14 }) {
  return (
    <span style={{ display: 'flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon
          key={i}
          name="star"
          size={size}
          color="#C8962E"
          fill={i <= Math.round(value) ? '#C8962E' : 'none'}
        />
      ))}
    </span>
  );
}
