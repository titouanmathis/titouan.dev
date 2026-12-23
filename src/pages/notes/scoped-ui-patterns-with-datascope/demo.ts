import { registerComponents } from '@studiometa/js-toolkit';
import { Action } from '@studiometa/ui/Action';
import { DataBind } from '@studiometa/ui/DataBind';
import { DataComputed } from '@studiometa/ui/DataComputed';
import { DataModel } from '@studiometa/ui/DataModel';
import { DataScope } from '@studiometa/ui/DataScope';

// DataScope draws the boundary; the Data primitives do the syncing.
// Registering once is enough, the demos below reuse this same set.
registerComponents(DataScope, DataModel, DataBind, DataComputed, Action);
