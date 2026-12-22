import type { Post } from "./post-tool";

/** The last few posts, for the test page, with the question each one answers. Memory only. */
const g = globalThis as typeof globalThis & { borrowBotPosts?: Post[]; borrowBotAsked?: Map<string, string> };
export const posts = (g.borrowBotPosts ??= []);

const asked = (g.borrowBotAsked ??= new Map());

/** Remember a test mention by its thread, so its answer can be shown beside it. */
export function remember(thread_ts: string, question: string) {
  asked.set(thread_ts, question);
  if (asked.size > 50) asked.delete(asked.keys().next().value!);
}

export function record(post: Post) {
  posts.unshift({ ...post, question: post.thread_ts && asked.get(post.thread_ts) });
  posts.length = Math.min(posts.length, 10);
}
