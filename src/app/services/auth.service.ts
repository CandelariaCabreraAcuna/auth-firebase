import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private oauthService: OAuthService, @Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.configure();
    }
  }

  private configure() {
    const authConfig: AuthConfig = {
      issuer: 'https://accounts.google.com',
      strictDiscoveryDocumentValidation: false,

      redirectUri: window.location.origin,
      clientId: '530280922811-0lhfue4e3huo2l2psn35ratgqm2vehoa.apps.googleusercontent.com',
      scope: 'openid profile email',
    };

    this.oauthService.configure(authConfig);
    this.oauthService.loadDiscoveryDocumentAndTryLogin();
  }

  login() {
    this.oauthService.initLoginFlow();
  }

  logout() {
    this.oauthService.logOut();
    this.oauthService.revokeTokenAndLogout();
    localStorage.clear();
    sessionStorage.clear();
  }

  get profile() {
    return this.oauthService.getIdentityClaims() as {
      name?: string;
      email?: string;
      picture?: string;
    };
  }

  get isLoggedIn() {
    return !!this.oauthService.getAccessToken();
  }
}
