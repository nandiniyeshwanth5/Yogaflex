import { Routes } from '@angular/router';

// User/Website Components
import { LandingPageComponent } from './component/website/landing-page/landing-page.component';
import { LoginComponent } from './component/admin/login/login.component';
import { SignupComponent } from './component/admin/signup/signup.component';
import { ResetPasswordComponent } from './component/admin/reset-password/reset-password.component';
import { FeaturesComponent } from './component/website/landing-page/features/features.component';
import { BookingComponent } from './component/admin/booking/booking.component';

// Admin Components
import { DashboardComponent } from './component/admin/dashboard/dashboard.component';
import { DashboardHomeComponent } from './component/admin/dashboard/home/dashboard-home.component';
import { PaymentComponent } from './component/admin/payment/payment.component';
import { PaymentManagementComponent } from './component/admin/payment-management/payment-management.component';
import { ScheduleComponent } from './component/admin/schedule/schedule.compoment';
import { TrainerComponent } from './component/admin/trainer/trainer.component';
import { UserComponent } from './component/admin/user/user.component';
import { YogaclassComponent } from './component/admin/yogaclass/yogaclass.component';

export const routes: Routes = [
  { path: '', redirectTo: 'landing', pathMatch: 'full' },

  // Website/User
  { path: 'landing', component: LandingPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'features', component: FeaturesComponent },
  { path: 'book/:module', component: BookingComponent },  // 👈 FIXED with comma

  // Admin routes
  {
    path: 'admin/dashboard',
    component: DashboardComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: DashboardHomeComponent },
      { path: 'payment', component: PaymentComponent },
      { path: 'payment-management', component: PaymentManagementComponent },
      { path: 'booking', component: BookingComponent },
      { path: 'schedule', component: ScheduleComponent },
      { path: 'trainer', component: TrainerComponent },
      { path: 'user', component: UserComponent },
      { path: 'yogaclass', component: YogaclassComponent },
    ]
  },

  // Fallback
  { path: '**', redirectTo: 'landing' }
];
