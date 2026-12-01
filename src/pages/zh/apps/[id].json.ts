import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';
import { buildPageModel } from '../../../lib/facts.mjs';

// /zh/apps/<slug>.json — machine model for a Chinese translation.
export const getStaticPaths = (async () => {
  const guides = await getCollection('appsZh', ({ data }) => data.status === 'audited');
  return guides.map((entry) => ({
    params: { id: entry.id },
    props: { model: buildPageModel(entry, 'appsZh') },
  }));
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) =>
  new Response(JSON.stringify(props.model, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
