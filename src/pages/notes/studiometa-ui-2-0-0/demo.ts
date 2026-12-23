import { registerComponents } from '@studiometa/js-toolkit';
import { Action, Carousel, Marquee } from '@studiometa/ui';

// Carousel registers its whole family: wrapper, items, dots, count, progress…
registerComponents(Action, Carousel, Marquee);
