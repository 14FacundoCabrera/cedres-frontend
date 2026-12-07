import { useSearchParams } from 'react-router-dom'
import { PageHero, PostCard, usePageTitle } from '../components/ui'
import { posts } from '../lib/content'

export default function Novedades() {
  usePageTitle('Novedades')
  const [params, setParams] = useSearchParams()
  const tag = params.get('tag') ?? ''
  const tags = [...new Set(posts.flatMap((p) => p.tags))].sort()
  const list = tag ? posts.filter((p) => p.tags.includes(tag)) : posts

  return (
    <>
      <PageHero eyebrow="Novedades" title="Noticias y obras en marcha" text="Avances de obra, entregas y consejos técnicos." />
      <section className="py-20">
        <div className="container-page">
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por etiqueta">
              {['', ...tags].map((t) => (
                <button
                  key={t || 'todas'}
                  type="button"
                  aria-pressed={tag === t}
                  onClick={() => setParams(t ? { tag: t } : {}, { replace: true })}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                    tag === t ? 'bg-wheat-500 text-ink-950' : 'bg-steel-100 text-ink-800 hover:bg-steel-200'
                  }`}
                >
                  {t || 'Todas'}
                </button>
              ))}
            </div>
          )}

          {list.length === 0 ? (
            <p className="mt-10 text-steel-500">Todavía no hay publicaciones.</p>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
