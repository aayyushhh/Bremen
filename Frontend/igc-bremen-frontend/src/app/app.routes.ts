import { DashboardComponent } from './pages/dashboard/dashboard';
import { LoginComponent } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { StudentDashboardComponent } from './pages/student-dashboard/student-dashboard';
import { AlumniDashboardComponent } from './pages/alumni-dashboard/alumni-dashboard';


export const routes = [
  { path: '', component: DashboardComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'student-dashboard', component: StudentDashboardComponent },
  { path: 'alumni-dashboard', component: AlumniDashboardComponent },
  { path: '**', redirectTo: '' }
];
