import { Routes } from '@angular/router';
import { Acceuil } from './composants/acceuil/acceuil';
import { APropos } from './composants/a-propos/a-propos';
import { Projets } from './composants/projets/projets';
import { Competence } from './composants/competence/competence';
import { Contact } from './composants/contact/contact';

export const routes: Routes = [
    {path:'',component: Acceuil},
    {path:'Acceuil',component: Acceuil},
    {path:'A-propos',component: APropos},
    {path:'Projets',component: Projets},
    {path:'Compétence',component: Competence},
    {path:'Contact',component: Contact},
    {path:'**',component: Acceuil},
];
