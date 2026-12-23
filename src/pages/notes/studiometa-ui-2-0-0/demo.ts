import { registerComponents } from '@studiometa/js-toolkit';
import { Action } from '@studiometa/ui/Action';
import { Carousel } from '@studiometa/ui/Carousel';
import { Marquee } from '@studiometa/ui/Marquee';

// Carousel registers its whole family: wrapper, items, dots, count, progress…
registerComponents(Action, Carousel, Marquee);
