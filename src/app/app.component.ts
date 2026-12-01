import { Component, DestroyRef, HostListener, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { LANG, Lang, setLang } from './i18n/lang';
import { UI } from './i18n/ui';
import { filter } from 'rxjs';
import { SearchDialogComponent } from './search/search-dialog.component';
import { ThemeMode, ThemeService } from './live/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SearchDialogComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private readonly router = inject(Router);

  readonly theme = inject(ThemeService);
  readonly t = UI;
  readonly lang = LANG;
  readonly langs: Lang[] = ['en', 'fr'];
  readonly themes = computed(() => {
    const names = UI().shell.themes;
    return ([['day', '☼'], ['night', '☾'], ['auto', '◐']] as [ThemeMode, string][])
      .map(([mode, icon]) => ({ mode, icon, label: names[mode][0], title: names[mode][1] }));
  });
  searchOpen = signal(false);

  readonly nav = computed(() => {
    const titles = UI().meta.titles;
    return ['work', 'experience', 'about', 'skills', 'education', 'shipping', 'music', 'contact'].map(key => ({ path: '/' + key, label: titles[key] }));
  });

  /** titleKey of the current route ('' on the home page, null when the page sets its own title). */
  private readonly titleKey = signal<string | null>(null);

  constructor() {
    // Leave room for the sticky header when the router scrolls to a #fragment.
    inject(ViewportScroller).setOffset([0, 96]);

    // Tab title and meta description follow the route and the language.
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      const ui = UI();
      const key = this.titleKey();
      meta.updateTag({ name: 'description', content: ui.meta.description });
      if (key === '') title.setTitle(ui.meta.homeTitle);
      else if (key) title.setTitle(ui.meta.titles[key] + ' · Yahya Berbeche');
    });

    // Briefly highlight the element a search result pointed at.
    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.titleKey.set(routeTitleKey(this.router.routerState.snapshot.root));
        const fragment = this.router.parseUrl(this.router.url).fragment;
        if (!fragment) return;
        window.setTimeout(() => {
          const el = document.getElementById(fragment);
          if (!el) return;
          el.classList.remove('search-hit');
          void el.offsetWidth;
          el.classList.add('search-hit');
          window.setTimeout(() => el.classList.remove('search-hit'), 2200);
        }, 50);
      });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  setLang(lang: Lang): void {
    setLang(lang);
  }

  openSearch(): void {
    this.searchOpen.set(true);
  }

  closeSearch(): void {
    this.searchOpen.set(false);
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.searchOpen()) {
      this.closeSearch();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchOpen.update(open => !open);
      return;
    }
    const target = event.target as HTMLElement | null;
    const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === '/' && !this.searchOpen()) {
      event.preventDefault();
      this.openSearch();
    } else if (event.key.toLowerCase() === 't' && !this.searchOpen()) {
      this.theme.cycle();
    }
  }
}

function routeTitleKey(root: ActivatedRouteSnapshot): string | null {
  let route = root;
  while (route.firstChild) route = route.firstChild;
  if (route.data['titleKey']) return route.data['titleKey'] as string;
  return route.routeConfig?.path === '' ? '' : null;
}
