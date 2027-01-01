import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { LucideCircleMinus, LucideTrash } from '@lucide/angular';

export interface TableItem {
  _id: string;
  name: string;
  /** Color of the left border; null gives the default one. */
  color?: string | null;
  /** Grey text after the name. */
  note?: string;
  noOpen?: boolean;
  noDelete?: boolean;
}

/** Names with a delete button, sorted by clicking the header. */
@Component({
  selector: 'app-item-table',
  templateUrl: './item-table.component.html',
  styleUrls: ['./item-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCircleMinus, LucideTrash],
})
export class ItemTableComponent {
  items = input.required<TableItem[]>();
  /** Leaves space for app-table-header above. */
  belowHeader = input(false);
  /** Trash icon on a plain background instead of a minus on a red one. */
  trashIcon = input(false);
  /** Shows items in the given order until the header is clicked. */
  keepOrder = input(false);
  open = output<TableItem>();
  remove = output<TableItem>();

  /** Direction picked in the header; null until the first click. */
  private picked = signal<1 | -1 | null>(null);
  private direction = computed(
    () => this.picked() ?? (this.keepOrder() ? null : 1),
  );
  sortedItems = computed(() => {
    const direction = this.direction();
    return direction === null
      ? this.items()
      : [...this.items()].sort(
          (a, b) => direction * a.name.localeCompare(b.name, 'pl'),
        );
  });

  sortByName() {
    this.picked.set(this.direction() === 1 ? -1 : 1);
  }

  border({ color }: TableItem): string | null {
    return color === undefined ? null : `4px solid ${color || 'blue'}`;
  }
}
