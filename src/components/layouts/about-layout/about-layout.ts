import { Component, signal } from '@angular/core';
import { RouterModule, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AboutNav } from '../../page_parts/about-nav/about-nav';

@Component({
  selector: 'app-about-layout',
  imports: [RouterModule, AboutNav],
  templateUrl: './about-layout.html',
  styleUrl: './about-layout.css',
})
export class AboutLayout {
  /**
   * Using a signal makes reads reactive, but a plain string also works.
   * the problem you were seeing on reload was not the type of pageTitle,
   * but that we never set it before the first NavigationEnd event fired.
   */
  pageTitle = signal('');

  constructor(private router: Router, private route: ActivatedRoute) {
    // set initial value immediately; this covers the case when the
    // navigation end has already happened by the time the component is created.
    this.updateTitleFromRoute();

    // update title whenever navigation ends (route data is a fallback)
    this.router.events.pipe(
      filter(evt => evt instanceof NavigationEnd)
    ).subscribe(() => this.updateTitleFromRoute());
  }

  private updateTitleFromRoute() {
    let child = this.route.firstChild;
    if (!child) {
      // no active child (e.g. on home path) – clear title
      this.pageTitle.set('');
      return;
    }

    while (child?.firstChild) {
      child = child.firstChild;
    }
    const dataTitle = child?.snapshot?.data?.['title'] || '';
    this.pageTitle.set(dataTitle);
  }

  onActivate(component: any) {
    // when the page component provides its own title property, use it
    if (component && component.title) {
      this.pageTitle.set(component.title);
    }
  }
}
