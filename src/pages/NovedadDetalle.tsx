import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import Icon from '../components/Icon'
import { PostCard, Prose, usePageTitle } from '../components/ui'
import { formatDate, posts } from '../lib/content'
import NotFound from './NotFound'

export default function NovedadDetalle() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  usePageTitle(post?.title ?? 'Publicación no encontrada')
  if (!post) return <NotFound />

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <article>
        <header className="bg-ink-900 pb-14 pt-36 text-white">
          <div className="container-page max-w-4xl">
            <Link to="/novedades" className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-steel-200 hover:text-white">
              <Icon name="arrow" className="size-4 rotate-180" /> Novedades
            </Link>
            <p className="mt-6 text-sm uppercase tracking-wider text-wheat-400">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.author && <> · {post.author}</>}
            </p>
            <h1 className="mt-3 text-5xl font-bold uppercase leading-tight sm:text-6xl">{post.title}</h1>
            {post.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t}>
                    <Link to={`/novedades?tag=${encodeURIComponent(t)}`} className="rounded-full bg-white/10 px-3 py-1 text-sm capitalize hover:bg-white/20">
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
        <div className="container-page max-w-4xl py-14">
          <div className="aspect-[16/8] overflow-hidden rounded-sm">
            <Cover src={post.cover} alt={post.title} seed={post.slug} />
          </div>
          <p className="mt-10 text-xl text-steel-500">{post.excerpt}</p>
          <div className="mt-6">
            <Prose html={post.html} />
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-steel-100 py-20">
          <div className="container-page">
            <h2 className="text-4xl font-bold uppercase">Más novedades</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {others.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
