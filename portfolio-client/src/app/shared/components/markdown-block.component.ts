import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MarkdownModule, MarkdownService } from 'ngx-markdown';
import { VfsService } from '../../ide/services/vfs.service';

@Component({
  standalone: true,
  selector: 'app-markdown-block',
  imports: [CommonModule, MarkdownModule],
  template: `<markdown [data]="markdown"></markdown>`,
  host: { '(click)': 'onClick($event)' },
})
export class MarkdownBlockComponent {
  @Input() markdown = '';
  private readonly router = inject(Router);
  private readonly vfs = inject(VfsService);

  constructor(private markdownService: MarkdownService) {
    // Liens internes (commençant par /) → même onglet (nav SPA) ; externes → nouvel onglet.
    this.markdownService.renderer.link = ({ href, title, text }: { href: string; title?: string | null; text: string }) => {
      const attrs = href && href.startsWith('/') ? '' : ' target="_blank" rel="noopener noreferrer"';
      return `<a href="${href}"${attrs} title="${title || ''}">${text}</a>`;
    };

    // Ligne « Angular · TypeScript · … » (section Stack) → les mêmes noms avec leur logo.
    // Le fichier source reste du texte simple, pour l'assistant comme pour la vue source.
    // `this` = le renderer que marked utilise vraiment : ngx-markdown le clone à chaque rendu.
    const techIcons = this.vfs.techIcons;
    this.markdownService.renderer.paragraph = function ({ text, tokens }) {
      const icons = techIcons();
      const names = text.split(' · ');
      if (!names.every((name) => icons[name])) return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      const items = names.map((name) => `<li><img src="${icons[name]}" alt="">${name}</li>`);
      return `<ul class="tech-stack">${items.join('')}</ul>\n`;
    };
  }

  // Intercepte les liens internes pour router sans recharger la page.
  onClick(e: MouseEvent): void {
    const anchor = (e.target as HTMLElement)?.closest('a');
    const href = anchor?.getAttribute('href');
    if (anchor && href && href.startsWith('/')) {
      e.preventDefault();
      this.router.navigateByUrl(href);
    }
  }
}
