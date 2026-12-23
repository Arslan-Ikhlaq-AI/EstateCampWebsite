import { DrawnUnderline, shimmerClassName, Word } from '@/Components/HeroHeadline';
import QuestionList, { FaqStructuredData } from '@/Components/QuestionList';
import Reveal from '@/Components/Reveal';
import { buttonVariants } from '@/Components/ui/button';
import SiteLayout from '@/Layouts/SiteLayout';
import { cn } from '@/lib/utils';
import { Head, usePage } from '@inertiajs/react';
import { BedDouble, Check, Gift, Minus, Tag } from 'lucide-react';
import { useId, useState } from 'react';

/** The currencies to see the prices in, in the order of their tabs. The plans are priced in dirhams. */
const CURRENCIES = [
    { code: 'USD', sign: '$', name: 'US dollar' },
    { code: 'AED', name: 'UAE dirham' },
    { code: 'SAR', name: 'Saudi riyal' },
    { code: 'PKR', name: 'Pakistani rupee' },
    { code: 'EUR', sign: '€', name: 'Euro' },
];

/** What a plan can have beyond the modules every plan has, by its name in config/estatecamp.php. */
const EXTRAS = [
    { key: 'team_chat', label: 'Team chat' },
    { key: 'quotations', label: 'Quotations' },
    { key: 'payroll', label: 'Staff, attendance and payroll' },
    { key: 'team_setup', label: 'Our team sets up your camps with you' },
    { key: 'priority_support', label: 'Priority support' },
];

/** The modules every plan has. */
const CORE = [
    'Rooms, shops and apartments',
    'Contracts and clients',
    'Cheques, payments and invoices',
    'Landlords and head leases',
    'Maintenance and AMCs',
    'Reports and VAT',
    'Permissions, page by page',
    'Arabic and English',
];

const number = (value) => value.toLocaleString('en-US');

/** The free months every plan starts with, in words: "1 month" or "2 months". */
const freeLabel = (months) => (months === 1 ? '1 month' : `${months} months`);

/** A day such as 2027-01-10 as "10 January", with its year when asked. */
const dayLabel = (day, withYear = false) =>
    new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC', ...(withYear && { year: 'numeric' }) });

/** The rooms a plan is for, from where the plan before it ends. */
const roomsLabel = (plan, previous) => {
    if (!previous) {
        return `Up to ${number(plan.rooms)}`;
    }

    return plan.rooms === null ? `Over ${number(previous.rooms)}` : `${number(previous.rooms + 1)} to ${number(plan.rooms)}`;
};

/**
 * One choice out of a few, on a soft track with a white pill on the one chosen.
 */
function PillChoice({ legend, value, choices, onChange, className }) {
    const name = useId();

    return (
        <fieldset className={cn('inline-flex max-w-full rounded-full bg-[#eaf1fb] p-1 ring-1 ring-brand-navy/[0.07] ring-inset', className)}>
            <legend className="sr-only">{legend}</legend>
            {choices.map((choice) => (
                <label
                    key={choice.value}
                    title={choice.title}
                    className="flex h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap text-slate-600 transition-colors duration-200 hover:text-brand-navy has-checked:bg-white has-checked:text-brand-navy has-checked:shadow-[0_1px_3px_rgb(0_8_81/0.12),0_4px_12px_-4px_rgb(0_8_81/0.15)] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:px-5"
                >
                    <input type="radio" name={name} checked={choice.value === value} onChange={() => onChange(choice.value)} className="sr-only" />
                    {choice.label}
                    {choice.note && <span className="text-[0.8125rem] text-emerald-700">{choice.note}</span>}
                </label>
            ))}
        </fieldset>
    );
}

/**
 * The offer that is running: how much it takes off, and until when.
 */
function OfferBanner({ offer }) {
    const daysLeft = { 0: 'Last day today', 1: '1 day left' }[offer.daysLeft] ?? `${offer.daysLeft} days left`;

    return (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-x-6 gap-y-4 rounded-[1.75rem] bg-linear-to-r from-[#fdeebd] via-brand-sun to-[#fbd25a] p-5 text-center text-brand-navy shadow-[0_24px_48px_-28px_rgb(180_120_0/0.6)] sm:flex-row sm:px-7 sm:text-start">
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/70 text-gold-ink">
                <Tag className="size-6" />
            </span>
            <p className="flex-1">
                <span className="block font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance">{offer.yearlyOff}% off when you pay yearly</span>
                <span className="mt-0.5 block font-medium">{offer.monthlyOff}% off when you pay monthly. On every plan.</span>
            </p>
            <p className="shrink-0 rounded-2xl bg-white/70 px-4 py-2.5 text-center">
                <span className="block font-display text-lg leading-tight font-extrabold whitespace-nowrap">{daysLeft}</span>
                <span className="block text-sm whitespace-nowrap">Ends {dayLabel(offer.endsOn)}</span>
            </p>
        </div>
    );
}

/**
 * One plan: the rooms it is for, its price, and what it has.
 * `isMain` is the one on the deep blue.
 */
function PlanCard({ plan, previous, isYearly, money, isMain }) {
    const { appLinks, pricing } = usePage().props;
    const { offer, yearlyMonths, freeMonths } = pricing;
    const price = isYearly ? plan.yearly.perMonth : plan.monthly.now;
    const isReduced = price < plan.monthly.full;
    const saving = offer ? `${isYearly ? offer.yearlyOff : offer.monthlyOff}% off` : `${12 - yearlyMonths} months free`;
    const added = EXTRAS.filter(({ key }) => plan.includes.includes(key) && !previous?.includes.includes(key)).map(({ label }) => label);
    const features = previous ? added : CORE;
    const rooms = roomsLabel(plan, previous);
    const line = isMain ? 'border-white/20' : 'border-slate-200';
    const quiet = isMain ? 'text-white/80' : 'text-slate-600';

    return (
        <article
            aria-labelledby={`plan-${plan.key}`}
            className={cn(
                'relative isolate flex flex-col rounded-[1.75rem] p-6 sm:p-7',
                isMain
                    ? 'bg-linear-to-br from-[#16399c] via-brand-royal to-[#1d6fc8] text-white shadow-[0_40px_80px_-36px_rgb(30_64_175/0.75)]'
                    : 'bg-white text-slate-900 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-40px_rgb(30_64_175/0.4)] ring-1 ring-slate-200/80',
            )}
        >
            <div className="flex items-center justify-between gap-3">
                <h2 id={`plan-${plan.key}`} className={cn('font-display text-2xl font-extrabold tracking-[-0.03em]', !isMain && 'text-brand-navy')}>
                    {plan.name}
                </h2>
                {freeMonths > 0 && (
                    <span
                        className={cn(
                            'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-bold whitespace-nowrap',
                            isMain ? 'bg-brand-sun text-brand-navy' : 'bg-[#fdeebd] text-gold-ink ring-1 ring-brand-sun/70',
                        )}
                    >
                        <Gift aria-hidden="true" className="size-3.5" />
                        {freeLabel(freeMonths)} free
                    </span>
                )}
            </div>
            <p className={cn('mt-3 flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-semibold', isMain ? 'bg-white/12' : 'bg-brand-mist text-brand-navy')}>
                <BedDouble aria-hidden="true" className={cn('size-5 shrink-0', isMain ? 'text-brand-sun' : 'text-brand-ink')} />
                {rooms} rooms
            </p>

            <p className="mt-6 flex min-h-7 items-center justify-between gap-2">
                {isReduced && (
                    <>
                        <s className={cn('font-medium tabular-nums', isMain ? 'text-white/70' : 'text-slate-500')}>
                            <span className="sr-only">Full price </span>
                            {money(plan.monthly.full)}
                        </s>
                        <span className={cn('rounded-full px-2.5 py-1 text-[0.8125rem] font-bold whitespace-nowrap', isMain ? 'bg-brand-sun text-brand-navy' : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200')}>
                            {saving}
                        </span>
                    </>
                )}
            </p>
            <p className={cn('mt-1 font-display text-[2.375rem] leading-tight font-extrabold tracking-[-0.04em] whitespace-nowrap tabular-nums xl:text-[2.125rem]', !isMain && 'text-brand-navy')}>
                {money(price)}
            </p>
            <p className={cn('mt-1 font-medium', quiet)}>a month</p>
            <p className={cn('mt-1 text-sm', quiet)}>
                {isYearly ? `${money(plan.yearly.now)} paid once a year` : 'paid every month'}
                {freeMonths > 0 && `, after your free ${freeMonths === 1 ? 'month' : 'months'}`}
            </p>

            <a
                href={`${appLinks.getStarted}?plan=${plan.key}&billing=${isYearly ? 'yearly' : 'monthly'}`}
                className={cn(buttonVariants({ variant: isMain ? 'inverse' : 'default', size: 'lg' }), 'mt-6 w-full rounded-full font-semibold')}
            >
                Choose {plan.name}
            </a>

            <div className={cn('mt-6 border-t pt-6', line)}>
                <p className="font-semibold">{previous ? `Everything in ${previous.name}${features.length ? ', and' : ', with higher limits'}` : 'In every plan'}</p>
                <ul className="mt-3 flex flex-col gap-2.5 text-[0.9375rem] empty:hidden">
                    {features.map((label) => (
                        <li key={label} className="flex items-start gap-2.5">
                            <Check aria-hidden="true" className={cn('mt-1 size-4 shrink-0', isMain ? 'text-brand-sun' : 'text-emerald-600')} />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

/**
 * Every limit and feature, plan beside plan. Phones go without it: four
 * plans do not fit beside each other, and the cards say the same.
 */
function ComparisonTable({ plans }) {
    const everyPlan = plans.map(() => true);
    const groups = [
        {
            name: 'Limits',
            rows: [
                ['Rooms, shops and apartments', plans.map((plan, index) => roomsLabel(plan, plans[index - 1]))],
                ['Camps and properties', plans.map(() => 'Unlimited')],
            ],
        },
        {
            name: 'Features',
            rows: [...CORE.map((label) => [label, everyPlan]), ...EXTRAS.map(({ key, label }) => [label, plans.map((plan) => plan.includes.includes(key))])],
        },
    ];

    return (
        <section aria-labelledby="compare-title" className="mx-auto hidden max-w-7xl px-8 pt-28 md:block">
            <h2 id="compare-title" className="text-center font-display text-3xl font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[2.75rem]">
                Compare the plans
            </h2>
            <div className="mt-10 overflow-x-auto rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-40px_rgb(30_64_175/0.4)] ring-1 ring-slate-200/80">
                <table className="w-full border-collapse text-[0.9375rem]">
                    <thead>
                        <tr>
                            <td className="w-[32%] px-7 py-5" />
                            {plans.map((plan) => (
                                <th key={plan.key} scope="col" className="px-3 py-5 text-center font-display text-lg font-extrabold text-brand-navy">
                                    {plan.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    {groups.map(({ name, rows }) => (
                        <tbody key={name}>
                            <tr className="bg-brand-mist">
                                <th colSpan={plans.length + 1} scope="colgroup" className="px-7 py-2.5 text-start font-semibold text-brand-ink">
                                    {name}
                                </th>
                            </tr>
                            {rows.map(([label, values]) => (
                                <tr key={label} className="border-b border-slate-100 last:border-0">
                                    <th scope="row" className="px-7 py-3.5 text-start font-medium text-slate-700">
                                        {label}
                                    </th>
                                    {values.map((value, index) => (
                                        <td key={plans[index].key} className="px-3 py-3.5 text-center font-semibold text-slate-900 tabular-nums">
                                            {value === true && <Check aria-label="Included" className="mx-auto size-5 text-emerald-600" />}
                                            {value === false && <Minus aria-label="Not included" className="mx-auto size-5 text-slate-300" />}
                                            {typeof value === 'string' && value}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    ))}
                </table>
            </div>
        </section>
    );
}

/** The questions on price. */
function pricingQuestions({ offer, yearlyMonths, freeMonths, plans }) {
    return [
        freeMonths > 0 && {
            topic: 'Free month',
            question: freeMonths === 1 ? 'Is the first month free?' : `Are the first ${freeMonths} months free?`,
            answer: `Yes. Every plan is free for the first ${freeLabel(freeMonths)}, from the day you sign up. You pay for your month or year only after that.`,
        },
        {
            topic: 'Rooms',
            question: 'What counts as a room?',
            answer: 'Every room, shop or apartment you add to EstateCamp counts as one, whether it is let or empty. The number of beds or people in it makes no difference.',
        },
        {
            topic: 'Choosing',
            question: 'Which plan do we need?',
            answer: `Add up the rooms in all your camps and properties and choose the plan for that number. With 2,000 rooms, for example, that is ${plans.find((plan) => plan.rooms === null || plan.rooms >= 2000).name}.`,
        },
        offer
            ? {
                  topic: 'Offer',
                  question: 'What is the offer, and when does it end?',
                  answer: `Every plan is ${offer.yearlyOff}% off when you pay yearly and ${offer.monthlyOff}% off when you pay monthly. The offer ends on ${dayLabel(offer.endsOn, true)}.`,
              }
            : {
                  topic: 'Paying',
                  question: 'Can we pay for the whole year?',
                  answer: `Yes. A year paid at once costs ${yearlyMonths} months instead of 12.`,
              },
        {
            topic: 'Changing',
            question: 'What happens when we reach our plan’s limit?',
            answer: 'Everything you already have keeps working. To add more rooms, contact us and we move you to a bigger plan.',
        },
        {
            topic: 'Renewing',
            question: 'What happens when our month or year ends?',
            answer: 'Contact us to renew. If the plan is not renewed by its last day, nobody in your company can sign in until it is. Your records stay saved.',
        },
        {
            topic: 'Setup',
            question: 'Is there a setup fee, and is VAT included?',
            answer: 'There is no setup fee. Prices do not include VAT.',
        },
    ].filter(Boolean);
}

export default function Pricing() {
    const { meta, pricing } = usePage().props;
    const { offer, yearlyMonths, freeMonths, plans, exchange } = pricing;
    const [isYearly, setIsYearly] = useState(true);
    const [currency, setCurrency] = useState('AED');
    const questions = pricingQuestions(pricing);

    /** An amount in dirhams, as it is in the currency chosen. */
    const money = (dirhams) => `${currency} ${number(Math.round(dirhams * (exchange.rates[currency] ?? 1)))}`;

    return (
        <SiteLayout>
            <Head title={meta.title}>
                <meta head-key="description" name="description" content={meta.description} />
            </Head>
            <FaqStructuredData questions={questions} />

            <section className="px-5 pt-12 sm:px-8 sm:pt-16">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="font-display text-[2.625rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance text-brand-navy sm:text-[4rem] sm:leading-[1.05]">
                        <Word delay={0}>Pay</Word> <Word delay={90}>for</Word> <Word delay={180}>the</Word>{' '}
                        <Word delay={270}>
                            <span className="relative inline-block whitespace-nowrap">
                                <span className={shimmerClassName}>rooms</span>
                                <DrawnUnderline id="pricing-underline" delay={800} className="-bottom-[0.1em] left-[3%] h-[0.26em] w-[94%]" />
                            </span>
                        </Word>{' '}
                        <Word delay={360}>you</Word> <Word delay={450}>run</Word>
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 sm:text-xl">
                        Count your rooms and choose the plan for that number. Camps and properties are unlimited.
                    </p>
                    {freeMonths > 0 && (
                        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-brand-navy shadow-[0_1px_3px_rgb(0_8_81/0.12),0_8px_20px_-8px_rgb(0_8_81/0.2)] ring-1 ring-brand-navy/[0.07]">
                            <Gift aria-hidden="true" className="size-5 text-gold-ink" />
                            Every plan is free for the first {freeLabel(freeMonths).replace(/^1 /, '')}
                        </p>
                    )}
                </div>

                {offer && (
                    <div className="mt-9">
                        <OfferBanner offer={offer} />
                    </div>
                )}

                <div className="mx-auto mt-9 flex max-w-7xl flex-col items-center justify-between gap-4 lg:flex-row">
                    <PillChoice
                        legend="How you pay"
                        value={isYearly ? 'yearly' : 'monthly'}
                        onChange={(value) => setIsYearly(value === 'yearly')}
                        choices={[
                            { value: 'yearly', label: 'Yearly', note: offer ? `${offer.yearlyOff}% off` : `${12 - yearlyMonths} months free` },
                            { value: 'monthly', label: 'Monthly', note: offer && `${offer.monthlyOff}% off` },
                        ]}
                    />
                    <PillChoice
                        legend="Currency"
                        value={currency}
                        onChange={setCurrency}
                        choices={CURRENCIES.map(({ code, sign, name }) => ({
                            value: code,
                            title: name,
                            label: (
                                <span>
                                    {sign && <span className="hidden sm:inline">{sign} </span>}
                                    {code}
                                </span>
                            ),
                        }))}
                    />
                </div>

                <div className="mx-auto mt-6 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {plans.map((plan, index) => (
                        <PlanCard key={plan.key} plan={plan} previous={plans[index - 1]} isYearly={isYearly} money={money} isMain={plan.key === 'professional'} />
                    ))}
                </div>
                <p className="mt-6 text-center text-sm text-pretty text-slate-600">
                    Prices do not include VAT. There is no setup fee.{freeMonths > 0 && ` The first ${freeMonths === 1 ? 'month is' : `${freeMonths} months are`} free on every plan.`}
                    {currency !== 'AED' && ` Converted from AED at the rate of ${dayLabel(exchange.date, true)}.`}
                </p>
            </section>

            <ComparisonTable plans={plans} />

            <section aria-labelledby="pricing-faq-title" className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
                <h2 id="pricing-faq-title" className="text-center font-display text-3xl font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[2.75rem]">
                    Questions about the price
                </h2>
                <Reveal
                    threshold={0.15}
                    className="mt-10 flex flex-col gap-1 rounded-[1.75rem] bg-white/80 p-2 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-36px_rgb(30_64_175/0.35)] ring-1 ring-slate-200/70"
                >
                    <QuestionList name="pricing-faq" questions={questions} />
                </Reveal>
            </section>
        </SiteLayout>
    );
}
