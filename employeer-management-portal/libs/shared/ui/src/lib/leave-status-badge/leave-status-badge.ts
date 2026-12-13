import { Component, input } from '@angular/core';

@Component({
  selector: 'lib-leave-status-badge',
  template: `<span>{{ status() }}</span>`,
})
export class LeaveStatusBadge {
  status = input<string>('pending');
}
