import { Routes } from '@angular/router';
import { PexesoInfoLayout } from '../components/layouts/pexeso-info-layout/pexeso-info-layout';
import { AboutLayout } from '../components/layouts/about-layout/about-layout';
import { Home } from '../components/pages/home/home';
import { AboutGame } from '../components/pages/about-game/about-game';
import { Rules } from '../components/pages/rules/rules';
import { Images } from '../components/pages/images/images';
import { SingleImg } from '../components/pages/single-img/single-img';

export const routes: Routes = [
  {
    path: '',
    component: PexesoInfoLayout,
    children: [
      { path: '', component: Home },
      {
        path: 'about-game',
        component: AboutLayout,
        children: [
          { path: '', component: AboutGame },
          { path: 'rules', component: Rules },
          { path: 'images', component: Images },
          { path: 'images/:name', component: SingleImg }
        ]
      }
    ]
  }
];
