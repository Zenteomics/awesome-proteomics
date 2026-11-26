import type { APIContext } from "astro"
import { ogCards, renderOg, type OgCard } from "../../lib/og"

export function getStaticPaths() {
  return ogCards().map((card) => ({ params: { path: card.path }, props: { card } }))
}

export async function GET({ props }: APIContext<{ card: OgCard }>) {
  return new Response(new Uint8Array(await renderOg(props.card)), {
    headers: { "Content-Type": "image/png" },
  })
}
