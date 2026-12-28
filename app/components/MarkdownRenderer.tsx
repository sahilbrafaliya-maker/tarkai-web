"use client";

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
    content: string;
    imageAltFallback?: string;
    emptyText?: string;
}

function safeMarkdownUrl(url: string): string {
    const trimmed = (url || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
        return trimmed;
    }
    try {
        const parsed = new URL(trimmed);
        if (['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
            return parsed.toString();
        }
    } catch {
        return '';
    }
    return '';
}

export default function MarkdownRenderer({
    content,
    imageAltFallback = "Blog illustration",
    emptyText = "Nothing to preview yet...",
}: MarkdownRendererProps) {
    if (!content || !content.trim()) {
        return <p className="text-gray-400 text-sm italic">{emptyText}</p>;
    }

    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            urlTransform={safeMarkdownUrl}
            components={{
                h1: ({ children }) => (
                    <h1 className="text-[28px] sm:text-[34px] font-bold text-neutral-950 tracking-[-0.025em] leading-[1.18] mt-10 mb-4 first:mt-0">
                        {children}
                    </h1>
                ),
                h2: ({ children }) => (
                    <h2 className="text-[22px] sm:text-[26px] font-bold text-neutral-950 tracking-[-0.02em] leading-[1.25] mt-9 mb-3 first:mt-0">
                        {children}
                    </h2>
                ),
                h3: ({ children }) => (
                    <h3 className="text-[18px] sm:text-[20px] font-bold text-neutral-900 leading-[1.35] mt-7 mb-2.5 first:mt-0">
                        {children}
                    </h3>
                ),
                h4: ({ children }) => (
                    <h4 className="text-[16px] sm:text-[17px] font-semibold text-neutral-900 mt-5 mb-2">
                        {children}
                    </h4>
                ),
                p: ({ children }) => (
                    <p className="text-[16px] sm:text-[16.5px] font-normal leading-[1.75] text-neutral-800 mb-5 last:mb-0">
                        {children}
                    </p>
                ),
                ul: ({ children }) => (
                    <ul className="list-disc list-outside pl-6 mb-5 space-y-2 text-[16px] sm:text-[16.5px] font-normal leading-[1.7] text-neutral-800">
                        {children}
                    </ul>
                ),
                ol: ({ children }) => (
                    <ol className="list-decimal list-outside pl-6 mb-5 space-y-2 text-[16px] sm:text-[16.5px] font-normal leading-[1.7] text-neutral-800">
                        {children}
                    </ol>
                ),
                li: ({ children }) => (
                    <li className="text-neutral-800 marker:text-neutral-500">
                        {children}
                    </li>
                ),
                blockquote: ({ children }) => (
                    <blockquote className="border-l-[3px] border-neutral-900 pl-5 pr-5 py-4 my-6 text-neutral-800 bg-neutral-50 not-italic">
                        {children}
                    </blockquote>
                ),
                code: ({ className, children, ...props }: any) => {
                    const isBlock = Boolean(className) || String(children).includes('\n');
                    return isBlock ? (
                        <code className="block bg-neutral-50 border border-neutral-200 text-neutral-900 text-sm p-4 rounded-lg overflow-x-auto font-mono mb-5 whitespace-pre" {...props}>
                            {children}
                        </code>
                    ) : (
                        <code className="bg-neutral-100 text-neutral-900 text-[14px] px-1.5 py-0.5 rounded font-mono" {...props}>
                            {children}
                        </code>
                    );
                },
                pre: ({ children }) => <pre className="mb-5 rounded-lg overflow-hidden">{children}</pre>,
                table: ({ children }) => (
                    <div className="my-7 w-full overflow-x-auto border border-neutral-200 bg-white">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[15px] text-neutral-800">
                            {children}
                        </table>
                    </div>
                ),
                thead: ({ children }) => (
                    <thead className="bg-neutral-50 text-neutral-950 font-semibold border-b border-neutral-200">
                        {children}
                    </thead>
                ),
                tbody: ({ children }) => <tbody className="divide-y divide-neutral-200 bg-white">{children}</tbody>,
                tr: ({ children }) => <tr className="bg-white">{children}</tr>,
                th: ({ children }) => <th className="px-5 py-3.5 font-bold text-[14.5px] text-neutral-950 whitespace-nowrap border-r border-neutral-200 last:border-r-0">{children}</th>,
                td: ({ children }) => <td className="px-5 py-3.5 align-top leading-[1.6] text-neutral-800 border-r border-neutral-200 last:border-r-0">{children}</td>,
                a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline underline-offset-2 hover:text-blue-800 font-normal">
                        {children}
                    </a>
                ),
                hr: () => <hr className="border-neutral-200 my-8" />,
                strong: ({ children }) => <strong className="font-bold text-neutral-950">{children}</strong>,
                em: ({ children }) => <em className="italic text-neutral-700">{children}</em>,
                del: ({ children }) => <del className="line-through text-neutral-400">{children}</del>,
                img: ({ src, alt }) => (
                    <span className="block my-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt={alt || imageAltFallback} className="rounded-lg max-w-full border border-neutral-200" />
                    </span>
                ),
            }}
        >
            {content}
        </ReactMarkdown>
    );
}
