import { Plus } from 'lucide-react';

/**
 * Questions that open in place, one at a time; the first starts open.
 * `name` groups them and must be unique on the page.
 */
export default function QuestionList({ questions, name = 'faq' }) {
    return (
        <>
            {questions.map(({ topic, question, answer }, index) => (
                <details
                    key={question}
                    name={name}
                    open={index === 0}
                    className="group details-smooth rounded-[1.25rem] transition-colors duration-300 open:bg-linear-to-br open:from-brand-mist open:via-white open:to-white open:ring-1 open:ring-brand-cyan/20 not-open:hover:bg-slate-50"
                >
                    <summary className="flex cursor-pointer list-none items-start gap-4 rounded-[1.25rem] px-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-5 sm:px-5 sm:py-5 [&::-webkit-details-marker]:hidden">
                        <span className="flex-1">
                            <span className="block text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase transition-colors duration-300 group-open:text-brand-ink">{topic}</span>
                            <span className="mt-1 block font-display text-[1.0625rem] font-semibold text-pretty text-slate-900">{question}</span>
                        </span>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition duration-300 group-open:rotate-45 group-open:bg-brand-royal group-open:text-white group-open:shadow-md group-open:shadow-brand-royal/25">
                            <Plus className="size-4" />
                        </span>
                    </summary>
                    <p className="px-4 pb-5 text-pretty text-slate-600 opacity-0 transition-opacity delay-100 duration-500 group-open:opacity-100 sm:ps-5 sm:pe-16">{answer}</p>
                </details>
            ))}
        </>
    );
}

/**
 * The questions and their answers as schema.org data, for search engines
 * and AI assistants.
 */
export function FaqStructuredData({ questions }) {
    const data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
    };

    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
