import Icon from './Icon.jsx';
import { STEPS } from '../data/products.js';

export default function StepBar({ current }) {
  return (
    <div className="steps">
      {STEPS.map((label, k) => {
        const cls = k < current ? 'done' : k === current ? 'on' : '';
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
            {k > 0 && <span className="bar2" />}
            <div className={`st ${cls}`}>
              <span className="n">{k < current ? <Icon name="check" size={14} color="#fff" /> : k + 1}</span>
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
