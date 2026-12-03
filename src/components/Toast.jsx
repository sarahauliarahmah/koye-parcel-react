import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toastItem } = useStore();
  return (
    <div className={`toast ${toastItem ? 'show' : ''}`} role="status" aria-live="polite">
      {toastItem?.text || ''}
    </div>
  );
}
