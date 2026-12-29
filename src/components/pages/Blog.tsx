import { Calendar, User, ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data";
import BoekStrook from "../BoekStrook";
import PageHeader from "../PageHeader";

export default function Blog({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <PageHeader label="Backstage" title="Onze blog">
          Over hoe we begonnen, hoe je een tuinconcert organiseert en waar je live muziek vindt in Spakenburg en Amersfoort.
        </PageHeader>

        {/* Blog Posts Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article 
                key={post.slug}
                className={`bg-brand-bg-2 border border-brand-crm/15  overflow-hidden flex flex-col justify-between hover:border-brand-gold transition-colors ${
                  isEven ? " shadow-[8px_8px_0_0_#5d2a58]" : " shadow-[8px_8px_0_0_#5d2a58]"
                }`}
              >
                <div className="p-6 sm:p-8 flex flex-col gap-4">
                  
                  {/* Category & Date */}
                  <div className="flex items-center gap-3 text-xs font-stamp text-brand-tlbr uppercase">
                    <span>{post.category}</span>
                    <span className="text-brand-cream/10">|</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" /> {post.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-poster text-2xl text-brand-cream uppercase tracking-wide leading-tight hover:text-brand-gold transition-colors">
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>

                  {/* Summary */}
                  <p className="text-brand-text-muted text-sm sm:text-base leading-relaxed line-clamp-4">
                    {post.summary}
                  </p>

                </div>

                {/* Card footer details */}
                <div className="p-6 sm:p-8 pt-0 border-t border-brand-crm/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-brand-text-muted font-stamp">
                    <User className="w-3.5 h-3.5 text-brand-tlbr" /> {post.author}
                  </div>
                  
                  <a 
                    href={`/blog/${post.slug}`}
                    className="font-poster uppercase tracking-widest text-xs text-brand-cream hover:text-brand-tlbr inline-flex items-center gap-1 group/link"
                  >
                    LEES MEER <ArrowRight className="w-4 h-4 text-brand-tlbr group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>

              </article>
            );
          })}
        </div>

        <BoekStrook title="Hulp nodig bij jouw concert?" text="Wil je zelf een live feest plannen of twijfel je over techniek en geluid? We denken graag mee." button="Vraag advies" />

      </div>
    </div>
  );
}
