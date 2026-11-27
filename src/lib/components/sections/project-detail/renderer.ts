import { createSlug, stripHtmlTagsDOM } from '$lib/utils';
import type { Renderer as MarkedRenderer } from 'marked';

export const renderer = (baseUrl: string, markedModule: { Renderer: new () => MarkedRenderer }) => {
  const renderer: MarkedRenderer = new markedModule.Renderer();

  renderer.heading = (text, level) => {
    return `<h${level} class="my-4 font-bold font-body text-slate-900 dark:text-white" id="${createSlug(stripHtmlTagsDOM(text))}">${text}</h${level}>`;
  };

  renderer.paragraph = (text) => {
    return `<p class="mb-4 last:mb-0 leading-relaxed">${text}</p>\n`;
  };

  renderer.strong = (text) => {
    return `<strong class="font-bold text-slate-900 dark:text-white">${text}</strong>`;
  };

  renderer.list = (body, ordered) => {
    const type = ordered ? 'ol' : 'ul';
    const styleClass = ordered ? 'list-decimal' : 'list-disc';
    return `<${type} class="${styleClass} pl-5">${body}</${type}>`;
  };

  renderer.listitem = (text) => {
    return `<li class="mb-1">${text}</li>`;
  };

  renderer.image = (href, title, text) => {
    const alt = (title ?? text ?? '').replace(/"/g, '&quot;');
    return `<img class="max-w-full h-auto" src="${href}" alt="${alt}" title="${alt}" />`;
  };

  renderer.table = (header, body) => {
    if (body) body = `<tbody>${body}</tbody>`;

    return (
      '<div class="overflow-x-auto">\n' +
      '<table class="border-collapse border border-slate-300 dark:border-slate-600 my-4 w-full">\n' +
      '<thead>\n' +
      header +
      '</thead>\n' +
      body +
      '</table>\n' +
      '</div>\n'
    );
  };

  renderer.tablecell = (content, flags) => {
    const type = flags.header ? 'th' : 'td';
    const baseClass = 'border border-slate-300 dark:border-slate-600 px-4 py-2';
    const textClass = flags.header
      ? 'font-bold text-slate-900 dark:text-white'
      : 'text-slate-700 dark:text-slate-300';
    const tag = flags.align
      ? `<${type} align="${flags.align}" class="${baseClass} ${textClass}">`
      : `<${type} class="${baseClass} ${textClass}">`;
    return tag + content + `</${type}>\n`;
  };

  renderer.link = (href, title, text) => {
    if (href === null) {
      return text;
    }

    if (
      !href.startsWith('http://') &&
      !href.startsWith('https://') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('#')
    ) {
      href = new URL(href, baseUrl).toString();
    }

    const safeHref = href.replace(/"/g, '&quot;');
    let out = '<a href="' + safeHref + '"';
    if (title) {
      out += ' title="' + title.replace(/"/g, '&quot;') + '"';
    }
    out +=
      ' class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline">' +
      text +
      '</a>';
    return out;
  };

  renderer.codespan = (code) => {
    return `<code class="bg-slate-200 dark:bg-slate-600 px-1.5 py-0.5 rounded font-code text-rose-700 dark:text-rose-300">${code}</code>`;
  };

  renderer.blockquote = (quote) => {
    return (
      '<blockquote class="my-4 py-4 border-l-4 border-slate-300 dark:border-slate-600 pl-4 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">' +
      quote +
      '</blockquote>\n'
    );
  };

  renderer.hr = () => '<hr class="my-4 border-slate-300 dark:border-slate-600" />';

  return renderer;
};

export const processHtml = (html: string, baseUrl?: string): string => {
  const base = baseUrl ?? '/';
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const resolveSrcset = (srcset: string): string =>
    srcset
      .split(',')
      .map((part) => {
        const trimmed = part.trim();
        if (!trimmed) return trimmed;
        const [url, ...descriptor] = trimmed.split(/\s+/);
        const resolved = url.startsWith('http') ? url : new URL(url, base).toString();
        return [resolved, ...descriptor].join(' ');
      })
      .join(', ');

  const imgs = doc.querySelectorAll('img');
  for (const img of imgs) {
    const src = img.getAttribute('src');
    if (src && !src.startsWith('http')) {
      img.setAttribute('src', new URL(src, base).toString());
    }

    const srcset = img.getAttribute('srcset');
    if (srcset) {
      img.setAttribute('srcset', resolveSrcset(srcset));
    }

    const existing = img.getAttribute('class') || '';
    const needed = ['max-w-full text-slate-900 dark:text-white'];
    const merged = needed.filter((c) => !existing.includes(c));
    if (merged.length > 0) {
      img.setAttribute('class', [existing, ...merged].filter(Boolean).join(' '));
    }
  }

  const sources = doc.querySelectorAll('source[srcset]');
  for (const source of sources) {
    const srcset = source.getAttribute('srcset');
    if (srcset) {
      source.setAttribute('srcset', resolveSrcset(srcset));
    }
  }

  const pictures = doc.querySelectorAll('picture');
  for (const picture of pictures) {
    const img = picture.querySelector('img');
    const darkSource = picture.querySelector('source[media*="prefers-color-scheme"]');
    if (!img || !darkSource) continue;

    const media = darkSource.getAttribute('media') || '';
    if (!/prefers-color-scheme:\s*dark/.test(media)) continue;

    const lightSrc = img.getAttribute('src') || '';
    const darkSrcset = darkSource.getAttribute('srcset') || '';
    const darkSrc = darkSrcset.split(',')[0]?.trim().split(/\s+/)[0] || '';
    if (!lightSrc || !darkSrc) continue;

    const makeImage = (src: string, themeClass: string) => {
      const clone = img.cloneNode(true) as HTMLImageElement;
      clone.removeAttribute('srcset');
      clone.setAttribute('src', src);
      const cls = clone.getAttribute('class') || '';
      clone.setAttribute('class', [cls, themeClass].filter(Boolean).join(' '));
      return clone;
    };

    const fragment = doc.createDocumentFragment();
    fragment.append(makeImage(lightSrc, 'md-theme-light'), makeImage(darkSrc, 'md-theme-dark'));
    picture.replaceWith(fragment);
  }

  const anchors = doc.querySelectorAll('a[href]');
  for (const a of anchors) {
    const href = a.getAttribute('href');
    if (
      href &&
      !href.startsWith('http') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('#')
    ) {
      a.setAttribute('href', new URL(href, base).toString());
    }
  }

  return doc.body.innerHTML;
};
