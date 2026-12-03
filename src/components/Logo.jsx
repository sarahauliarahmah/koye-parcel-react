import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function Logo({ gold = false, to = '/' }) {
  return (
    <Link to={to} className="logo">
      <div className={gold ? 'mark gold' : 'mark'}>
        <Icon name="gift" size={22} />
      </div>
      <div>
        <div className="t">Koye Parcel</div>
        <div className="s">MEDAN</div>
      </div>
    </Link>
  );
}
