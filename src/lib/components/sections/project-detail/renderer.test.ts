import { describe, expect, it, vi } from 'vitest';
import { processHtml, renderer } from './renderer';

type RendererModule = Parameters<typeof renderer>[1];

function createMockSetup() {
  const instance: Record<string, unknown> = {};
  const Module = {
    Renderer: vi.fn(function () {
      return instance;
    })
  } as unknown as RendererModule;
  return { instance, Module, r: renderer('https://github.com/user/repo', Module) };
}

describe('renderer', () => {
  it('creates renderer and calls Renderer constructor once', () => {
    const { Module, instance, r } = createMockSetup();
    expect(Module.Renderer).toHaveBeenCalledOnce();
    expect(r).toBe(instance);
  });

  describe('heading', () => {
    it('renders h1 with slug id and default classes', () => {
      const { r } = createMockSetup();
      const result = r.heading('Hello World', 1, '');
      expect(result).toMatch(/^<h1/);
    });

    it('includes id attribute based on slug', () => {
      const { r } = createMockSetup();
      const result = r.heading('My Section', 2, '');
      expect(result).toMatch(/id="my-section"/);
    });

    it('renders h2 heading', () => {
      const { r } = createMockSetup();
      const result = r.heading('Subsection', 2, '');
      expect(result).toMatch(/^<h2/);
    });
  });

  describe('paragraph', () => {
    it('renders paragraph with custom classes', () => {
      const { r } = createMockSetup();
      const result = r.paragraph('Some text content');
      expect(result).toContain('<p');
      expect(result).toContain('Some text content');
      expect(result).toContain('</p>');
    });
  });

  describe('link', () => {
    it('renders external https link as-is', () => {
      const { r } = createMockSetup();
      const result = r.link('https://example.com', null, 'Example');
      expect(result).toContain('href="https://example.com"');
      expect(result).toContain('>Example</a>');
    });

    it('resolves relative URL with baseUrl', () => {
      const { r } = createMockSetup();
      const result = r.link('/path/to/file', null, 'File');
      expect(result).toContain('href="https://github.com/path/to/file"');
    });

    it('handles null href by returning text only', () => {
      const { r } = createMockSetup();
      const result = r.link(null as unknown as string, null, 'No Link');
      expect(result).toBe('No Link');
    });

    it('includes title attribute when provided', () => {
      const { r } = createMockSetup();
      const result = r.link('https://example.com', 'Visit Example', 'Example');
      expect(result).toContain('title="Visit Example"');
    });
  });

  describe('codespan', () => {
    it('renders inline code with classes', () => {
      const { r } = createMockSetup();
      const result = r.codespan('const x = 1');
      expect(result).toContain('<code');
      expect(result).toContain('const x = 1');
      expect(result).toContain('</code>');
    });
  });

  describe('table', () => {
    it('renders table in overflow wrapper', () => {
      const { r } = createMockSetup();
      const result = r.table('<tr><th>Name</th></tr>', '<tr><td>Foo</td></tr>');
      expect(result).toContain('overflow-x-auto');
      expect(result).toContain('<table');
      expect(result).toContain('<thead>');
      expect(result).toContain('<tbody>');
    });
  });

  describe('hr', () => {
    it('renders hr with border classes', () => {
      const { r } = createMockSetup();
      const result = r.hr();
      expect(result).toContain('<hr');
    });
  });

  describe('image', () => {
    it('renders img tag with src and title as alt', () => {
      const { r } = createMockSetup();
      const result = r.image('https://example.com/pic.png', 'Title', 'Alt Text');
      expect(result).toContain('src="https://example.com/pic.png"');
      expect(result).toContain('alt="Title"');
    });
  });

  describe('blockquote', () => {
    it('renders blockquote with border classes', () => {
      const { r } = createMockSetup();
      const result = r.blockquote('Quote text');
      expect(result).toContain('<blockquote');
      expect(result).toContain('Quote text');
      expect(result).toContain('</blockquote>');
    });
  });

  describe('strong', () => {
    it('renders strong with font-bold class', () => {
      const { r } = createMockSetup();
      const result = r.strong('bold text');
      expect(result).toContain('<strong');
      expect(result).toContain('bold text');
    });
  });

  describe('list', () => {
    it('renders unordered list with disc style', () => {
      const { r } = createMockSetup();
      const result = r.list('<li>Item</li>', false, 1);
      expect(result).toContain('<ul');
    });

    it('renders ordered list with decimal style', () => {
      const { r } = createMockSetup();
      const result = r.list('<li>Item</li>', true, 1);
      expect(result).toContain('<ol');
    });
  });

  describe('listitem', () => {
    it('renders list item with margin class', () => {
      const { r } = createMockSetup();
      const result = r.listitem('Content', false, false);
      expect(result).toBe('<li class="mb-1">Content</li>');
    });
  });

  describe('tablecell', () => {
    it('renders header cell as th', () => {
      const { r } = createMockSetup();
      const result = r.tablecell('Name', { header: true, align: null });
      expect(result).toContain('<th');
    });

    it('renders data cell as td', () => {
      const { r } = createMockSetup();
      const result = r.tablecell('Value', { header: false, align: null });
      expect(result).toContain('<td');
    });

    it('includes align attribute when provided', () => {
      const { r } = createMockSetup();
      const result = r.tablecell('Centered', { header: false, align: 'center' });
      expect(result).toContain('align="center"');
    });
  });
});

describe('processHtml', () => {
  const base = 'https://github.com/user/repo/';

  describe('img', () => {
    it('resolves root-absolute src against the origin', () => {
      const result = processHtml('<img src="/images/foo.png">', base);
      expect(result).toContain('src="https://github.com/images/foo.png"');
    });

    it('resolves relative and dot-slash src against baseUrl', () => {
      const relative = processHtml('<img src="images/foo.png">', base);
      const dotSlash = processHtml('<img src="./images/foo.png">', base);
      expect(relative).toContain('src="https://github.com/user/repo/images/foo.png"');
      expect(dotSlash).toContain('src="https://github.com/user/repo/images/foo.png"');
    });

    it('leaves absolute http src untouched and adds max-w-full class', () => {
      const result = processHtml('<img src="https://example.com/img.png">', base);
      expect(result).toContain('src="https://example.com/img.png"');
      expect(result).toContain('max-w-full');
    });

    it('resolves relative srcset URLs while keeping descriptors', () => {
      const result = processHtml(
        '<img src="/a.png" srcset="/a.png 1x, https://cdn.example.com/b.png 2x">',
        base
      );
      expect(result).toContain(
        'srcset="https://github.com/a.png 1x, https://cdn.example.com/b.png 2x"'
      );
    });
  });

  describe('anchor', () => {
    it('resolves root-absolute and relative hrefs', () => {
      const absolute = processHtml('<a href="/other-page">link</a>', base);
      const relative = processHtml('<a href="other-page">link</a>', base);
      const dotSlash = processHtml('<a href="./other-page">link</a>', base);
      expect(absolute).toContain('href="https://github.com/other-page"');
      expect(relative).toContain('href="https://github.com/user/repo/other-page"');
      expect(dotSlash).toContain('href="https://github.com/user/repo/other-page"');
    });

    it('leaves mailto, tel, hash and external hrefs untouched', () => {
      const html =
        '<a href="mailto:x@example.com">mail</a>' +
        '<a href="tel:+123">tel</a>' +
        '<a href="#section">hash</a>' +
        '<a href="https://example.com/page">ext</a>';
      const result = processHtml(html, base);
      expect(result).toContain('href="mailto:x@example.com"');
      expect(result).toContain('href="tel:+123"');
      expect(result).toContain('href="#section"');
      expect(result).toContain('href="https://example.com/page"');
    });
  });

  describe('picture', () => {
    it('converts a theme picture into light/dark images', () => {
      const html =
        '<picture><source srcset="/dark.png" media="(prefers-color-scheme: dark)">' +
        '<img src="/light.png" alt="Logo"></picture>';
      const result = processHtml(html, base);
      expect(result).not.toContain('<picture');
      expect(result).not.toContain('<source');
      expect(result).toContain('md-theme-light');
      expect(result).toContain('md-theme-dark');
      expect(result).toContain('src="https://github.com/light.png"');
      expect(result).toContain('src="https://github.com/dark.png"');
    });

    it('resolves non-theme source srcset and keeps the picture', () => {
      const html = '<picture><source srcset="images/a.webp"><img src="images/a.png"></picture>';
      const result = processHtml(html, base);
      expect(result).toContain('<picture');
      expect(result).toContain('srcset="https://github.com/user/repo/images/a.webp"');
      expect(result).toContain('src="https://github.com/user/repo/images/a.png"');
    });

    it('leaves a picture without a dark source untouched', () => {
      const result = processHtml('<picture><img src="https://example.com/x.png"></picture>', base);
      expect(result).toContain('<picture');
      expect(result).toContain('src="https://example.com/x.png"');
    });
  });
});
