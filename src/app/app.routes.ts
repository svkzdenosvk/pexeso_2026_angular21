import { Routes } from '@angular/router';
import { PexesoInfoLayout } from '../components/layouts/pexeso-info-layout/pexeso-info-layout';
import { AboutLayout } from '../components/layouts/about-layout/about-layout';
import { Home } from '../components/pages/home/home';
import { AboutGame } from '../components/pages/about-game/about-game';
import { Rules } from '../components/pages/rules/rules';
import { Images } from '../components/pages/images/images';
import { SingleImg } from '../components/pages/single-img/single-img';
import { SettingsPage } from '../components/pages/settings-page/settings-page';

export const routes: Routes = [
  {
    path: '',
    component: PexesoInfoLayout,
    children: [
      { path: '', component: Home },
      { path: 'settings', component: SettingsPage },
      {
        path: 'about-game',
        component: AboutLayout,
        children: [
          { path: '', component: AboutGame, data: { title: 'O hre pexeso' } },
          { path: 'rules', component: Rules, data: { title: 'Pravidlá' } },
          { path: 'images', component: Images, data: { title: 'Hracie obrázky' } },
          { path: 'images/:name', component: SingleImg, data: { title: 'Detail obrázka' } },
        ],
      },
    ],
  },
];
