import { mergeApplicationConfig, provideAppInitializer } from '@angular/core';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { setMetadata } from './core/seo';

export const config = mergeApplicationConfig(appConfig, {
  providers: [
    provideServerRendering(withRoutes([{ path: '**', renderMode: RenderMode.Prerender }])),
    provideAppInitializer(setMetadata),
  ],
});
