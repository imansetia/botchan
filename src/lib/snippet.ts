// "$ cmd   # note" lines: colour the prompt and the comment (built as a string so <pre> keeps no template indentation).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function formatSnippet(snippet: string): string {
  return snippet
    .split('\n')
    .map((line) => {
      const [cmd, ...note] = line.replace(/^\$ /, '').split('#');
      const c = note.length ? `<span class="c">#${esc(note.join('#'))}</span>` : '';
      return `<span class="p">$</span> ${esc(cmd)}${c}`;
    })
    .join('\n');
}
