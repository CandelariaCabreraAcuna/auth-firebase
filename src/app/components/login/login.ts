import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

interface GoogleUser {
  name?: string;
  email?: string;
  picture?: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  user = signal<GoogleUser | null>(null);
  loggedIn = signal(false);

  constructor(public auth: AuthService) {
    this.loadUser();
  }

  private loadUser() {
    const profile = this.auth.profile as GoogleUser | null;
    if (profile) {
      this.user.set(profile);
      this.loggedIn.set(true);
    } else {
      this.user.set(null);
      this.loggedIn.set(false);
    }
  }

  login() {
    this.auth.login();
  }

  logout() {
    this.auth.logout();
    this.user.set(null);
    this.loggedIn.set(false);
  }
}
