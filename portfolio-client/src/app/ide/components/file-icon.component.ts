import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { VfsService } from '../services/vfs.service';
import { fileIcon } from '../ide-icons';

/** Icône d'un fichier : l'image du projet quand il en a une, sinon le codicon de son extension. */
@Component({
  selector: 'ide-file-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (image(); as src) {
      <img [src]="src" alt="" />
    } @else {
      <i [class]="'codicon ' + codicon().icon" [style.color]="codicon().color"></i>
    }
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; justify-content: center; width: 16px; flex: none; }
    img { width: 16px; height: 16px; object-fit: contain; }
    .codicon { font-size: 16px; }
  `],
})
export class FileIconComponent {
  readonly path = input.required<string>();
  private readonly vfs = inject(VfsService);

  readonly image = computed(() => this.vfs.getFile(this.path())?.icon ?? null);
  readonly codicon = computed(() => fileIcon(this.path().split('/').pop() ?? ''));
}
