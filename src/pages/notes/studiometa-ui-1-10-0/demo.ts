import { registerComponents } from '@studiometa/js-toolkit';
import { Action } from '@studiometa/ui/Action';
import { Toaster } from '@studiometa/ui/Toaster';
import { Toast } from '@studiometa/ui/Toast';

// The demo shares this one registration. `Toaster` clones its template into a
// `Toast` per notification, so both are registered here.
registerComponents(Action, Toaster, Toast);
