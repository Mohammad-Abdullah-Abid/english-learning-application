import { Link } from 'react-router-dom';
import './LinkHover.css';

export const LinkMap = (props) => (
  <Link {...props} className={`link-map ${props.className || ''}`}>{props.children}</Link>
);