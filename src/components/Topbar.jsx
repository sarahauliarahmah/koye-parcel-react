import Icon from './Icon.jsx';
import { waLink } from '../lib/format.js';

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="l">
          <Icon name="truck" size={16} /> Free delivery area Medan. Pesan sebelum pukul 15.00 untuk pengiriman hari ini.
        </div>
        <div className="r">
          <a href={waLink('Halo Koye Parcel, saya ingin bertanya.')} target="_blank" rel="noopener">
            WhatsApp 0812-xxxx-xxxx
          </a>
          <a href="#bantuan" onClick={(e) => e.preventDefault()}>Bantuan</a>
        </div>
      </div>
    </div>
  );
}
