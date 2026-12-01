import { createHash } from 'node:crypto';
import matter from 'gray-matter';

// Hash reader-facing material. Editing an internal review note or reformatting
// YAML should not invalidate all the work of reviewing the translation.
export function translationSourceHash(raw) {
  const { data, content } = matter(raw);
  const keys = ['title', 'description', 'faqs', 'reader_question_numbers', 'last_verified', 'verified_against', 'related', 'status'];
  const snapshot = keys.map((key) => data[key] ?? null);
  snapshot.push(content.trim().replaceAll('\r\n', '\n'));
  return createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
}
