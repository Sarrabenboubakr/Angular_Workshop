import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { InscriptionConference } from './components/inscription-conference/inscription-conference';
import { Confirmation } from './components/confirmation/confirmation';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { UserProfile } from './components/user-profile/user-profile';
import { ErrorPage } from './components/error-page/error-page';
import { ConferenceForm } from './components/conference-form/conference-form';

export const routes: Routes = [
  // Redirection par défaut au démarrage
  { path: '', redirectTo: 'conferences', pathMatch: 'full' },

  // Route statique avec child route (Figure 3)
  {
    path: 'conferences',
    component: ConferenceList,
    children: [{ path: 'inscription/:id', component: InscriptionConference }],
  },

  // Variante Figure 2 : route paramétrée de premier niveau (remplace la liste)
  // { path: 'inscription/:id', component: InscriptionConference },

  { path: 'confirmation/:id', component: Confirmation },
  { path: 'friends', component: FriendsList },
  { path: 'notifications',loadComponent: () => import('./components/notifications/notifications').then(m => m.Notifications) },
  { path: 'profile', component: UserProfile },
  // Faux path : toujours en dernier
  { path: 'add-conference', component: ConferenceForm },
  { path: 'edit-conference/:id', component: ConferenceForm },
  { path: '**', component: ErrorPage },
];