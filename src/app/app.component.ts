import { Component, DestroyRef, Inject, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const SITE_ORIGIN = 'https://www.ammaryaqoob.com';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'resumeangular';
  splashVisible = true;
  private readonly destroyRef = inject(DestroyRef);

  constructor(private router: Router, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.splashVisible = false;
    }, 800);

    // Give every route its own canonical URL (path only, no query string or #fragment).
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((e) => this.setCanonical(e.urlAfterRedirects));
  }

  private setCanonical(url: string): void {
    const path = url.split(/[?#]/)[0];
    const href = SITE_ORIGIN + (path === '/' ? '/' : path.replace(/\/+$/, ''));
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
