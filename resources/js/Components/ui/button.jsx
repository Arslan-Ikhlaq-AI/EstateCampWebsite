import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';

/**
 * The app's button look, light sweep included: on hover a band of light runs
 * across the button (its colour is the `--sheen` variable). Use the classes
 * on links too: `<a className={buttonVariants({ variant: 'brand' })}>`.
 * `glass` is frosted white for light, tinted surfaces such as the hero.
 */
const buttonVariants = cva(
    "relative [--sheen:rgb(28_181_224/0.22)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(110deg,transparent_38%,var(--sheen)_50%,transparent_62%)] after:[background-size:250%_100%] after:[background-position:150%_0] hover:after:[background-position:-50%_0] hover:after:transition-[background-position] hover:after:duration-700 hover:after:ease-out motion-reduce:after:hidden inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,translate] duration-150 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: 'bg-brand-royal text-white [--sheen:rgb(255_255_255/0.4)] shadow-xs inset-shadow-2xs inset-shadow-white/15 hover:bg-brand-royal/90',
                brand: 'bg-brand-gradient font-semibold text-white [--sheen:rgb(255_255_255/0.55)] shadow-md shadow-brand-blue/20 inset-shadow-2xs inset-shadow-white/30 hover:-translate-y-px hover:shadow-lg hover:shadow-brand-cyan/35',
                outline: 'border-slate-200 bg-white text-slate-900 shadow-xs hover:bg-slate-50',
                ghost: 'text-slate-700 hover:bg-brand-cyan/10 hover:text-brand-navy',
                inverse: 'bg-white text-brand-navy shadow-sm hover:bg-white/90',
                glass: 'bg-white/55 text-brand-navy backdrop-blur-md [--sheen:rgb(28_181_224/0.25)] shadow-xs inset-ring inset-ring-brand-navy/10 hover:bg-white/80',
            },
            size: {
                default: 'h-9 gap-2 px-3.5 text-sm',
                lg: 'h-11 gap-2 px-5 text-[0.9375rem]',
                xl: 'h-13 gap-2.5 rounded-xl px-7 text-base',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);

function Button({ className, variant, size, type = 'button', ...props }) {
    return <button type={type} data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
