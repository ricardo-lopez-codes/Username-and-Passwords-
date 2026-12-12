import rawCoursesText from '../../courses.txt?raw';

export const ACCESS_CODE = 'FRESHERS2026';
export const STORAGE_KEY = 'starter_vault_unlocked';

function parseBlocks(sectionText) {
  return sectionText
    .split(/\r?\n(?=\[)/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const record = {};
      for (const line of block.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('[')) continue;
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1) continue;
        const key = trimmed.slice(0, colonIdx).trim().toLowerCase();
        const value = trimmed.slice(colonIdx + 1).trim();
        record[key] = value;
      }
      return record;
    });
}

function parseCoursesFile(text) {
  const paidHeader = '=== SHARED PAID COURSES ===';
  const freeHeader = '=== FREE RECOMMENDED AI COURSES (BEGINNER FRIENDLY) ===';

  const paidStart = text.indexOf(paidHeader);
  const freeStart = text.indexOf(freeHeader);

  const paidSection =
    paidStart !== -1 && freeStart !== -1
      ? text.slice(paidStart + paidHeader.length, freeStart)
      : '';
  const freeSection =
    freeStart !== -1 ? text.slice(freeStart + freeHeader.length) : '';

  const paidCourses = parseBlocks(paidSection).map((item, idx) => ({
    id: `paid-${idx + 1}`,
    title: item.title || '',
    platform: item.platform || '',
    url: item['login url'] || '',
    email: item.email || '',
    password: item.password || '',
    authType: item['auth type'] || '',
    instructions: item.instructions || '',
    notes: item.notes || '',
  }));

  const freeTracks = parseBlocks(freeSection).map((item, idx) => ({
    id: `free-${idx + 1}`,
    title: item.title || '',
    provider: item.provider || '',
    url: item.url || '',
    cost: item.cost || '',
    highlights: item.highlights || '',
  }));

  return { paidCourses, freeTracks };
}

export const { paidCourses: PAID_COURSES, freeTracks: FREE_AI_TRACKS } =
  parseCoursesFile(rawCoursesText);
