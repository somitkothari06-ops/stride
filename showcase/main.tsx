import {createRoot} from 'react-dom/client';
import Desktop from '../components/personal-desktop';
import {Practice} from './Practice';
import './showcase.css';

createRoot(document.getElementById('root')!).render(<Desktop practice={Practice}/>);
