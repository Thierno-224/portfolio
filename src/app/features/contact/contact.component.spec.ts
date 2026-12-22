import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';
import { profile } from '../../core/portfolio.data';

describe('Copie de l’adresse', () => {
  afterEach(() => vi.unstubAllGlobals());

  async function copy(writeText: (text: string) => Promise<void>) {
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    page.querySelector('button')!.click();
    await fixture.whenStable();
    return page;
  }

  it('copie l’adresse du profil et annonce le succès', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const page = await copy(writeText);
    expect(writeText).toHaveBeenCalledExactlyOnceWith(profile.email);
    expect(page.querySelector('[role=status]')?.textContent).toContain('Adresse copiée');
  });

  it('conserve le lien et indique comment copier manuellement en cas de refus', async () => {
    const page = await copy(vi.fn().mockRejectedValue(new Error('Refus')));
    expect(page.querySelector('[role=status]')?.textContent).toContain('manuellement');
    expect(page.querySelector('a')?.href).toBe('mailto:' + profile.email);
  });
});
