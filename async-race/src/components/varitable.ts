import CreateGarage from '../pages/garage';
import CreateWinners from '../pages/winners';
import { Route } from './type';

export const routes: Route[] = [
  {
    path: '',
    component: new CreateGarage().render(),
  },
  {
    path: 'winners',
    component: new CreateWinners().render(),
  },
];
