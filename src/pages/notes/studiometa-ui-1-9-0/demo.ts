import { registerComponents } from '@studiometa/js-toolkit';
import { Action } from '@studiometa/ui/Action';
import { Carousel } from '@studiometa/ui/Carousel';
import { Dialog } from '@studiometa/ui/Dialog';
import { Transition } from '@studiometa/ui/Transition';
import { ViewTransition } from '@studiometa/ui/ViewTransition';

// Every demo on the page shares this one registration; each snippet only uses
// the components it needs. Carousel pulls in its own CarouselWrapper /
// CarouselItem / CarouselBtn / CarouselDrag children on its own.
registerComponents(Action, Dialog, Transition, ViewTransition, Carousel);
