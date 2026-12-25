import 'typeface-nunito';
import '../node_modules/ionicons/dist/css/ionicons.css';
import './index.scss';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = createRoot(document.getElementById('root'));
root.render(<App />);