import { SITE_FEEDS } from "@/lib/seo/page-seo";
import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { insightsData } from "@/content/pages/insightsData";
import { sortInsightsByUpdatedDate } from "@/lib/blog-seo";
import { FinalCta } from "@/components/home/final-cta";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Insights & Blog - Hulm Solutions",
  description: "Read the latest news, guides, and insights from the Hulm POS team.",
  alternates: { canonical: "/blogs/", types: SITE_FEEDS },
};

export default function InsightsPage() {
  const sortedInsights = sortInsightsByUpdatedDate(insightsData);
  const featuredInsight = sortedInsights[0];
  const remainingInsights = sortedInsights.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/70 bg-white pt-10 pb-16 sm:pt-14 lg:pt-16 lg:pb-20 text-center">
        <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0" />
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Knowledge Hub</span>
            </div>
            <h1 className="text-3xl font-bold leading-[1.18] tracking-[-0.03em] text-[#0F2A26] text-balance sm:text-4xl lg:text-[44px] mb-4">
              Insights &amp; Resources
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed font-normal">
              Stay ahead of the curve with expert POS guides, industry trends, and product updates from the Hulm team.
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Insight */}
      <Section className="bg-white py-12 lg:py-16">
        <Container>
          <div className="lift group relative overflow-hidden rounded-3xl border border-[#E4E2DA] shadow-xs hover:border-[#167c70] transition-all duration-300">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#FAF9F5]">
                <Image 
                  src={featuredInsight.imageUrl} 
                  alt={featuredInsight.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, calc(100vw - 32px)"
                  className="object-contain p-3 sm:p-5 group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-4 mb-5 text-xs sm:text-sm text-zinc-500">
                  <span className="bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] px-3 py-0.5 rounded-full font-semibold text-xs">
                    {featuredInsight.category}
                  </span>
                  <div className="flex items-center gap-1 font-medium"><Calendar className="w-3.5 h-3.5" /> {featuredInsight.dateLabel}</div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A26] mb-4 group-hover:text-[#167c70] transition-colors tracking-tight">
                  {featuredInsight.title}
                </h2>
                <p className="text-base text-zinc-600 mb-8 leading-relaxed font-normal">
                  {featuredInsight.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#E4E2DA]">
                  <div className="flex items-center gap-4 text-xs sm:text-sm text-zinc-500">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-[#E4E2DA] bg-[#FAF9F5] flex items-center justify-center shrink-0">
                        <Image 
                          src="/images/author/hulm-editorial-team.png" 
                          alt={featuredInsight.author} 
                          width={24}
                          height={24}
                          className="object-contain p-0.5" 
                        />
                      </div>
                      <Link href="/author/" className="hover:text-[#167c70] transition-colors font-medium text-zinc-700">
                        {featuredInsight.author}
                      </Link>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium"><Clock className="w-3.5 h-3.5" /> {featuredInsight.readTime}</div>
                  </div>
                  <Link href={`/blog/${featuredInsight.slug}/`} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF9F5] group-hover:bg-[#167c70] group-hover:text-white transition-colors border border-[#E4E2DA]">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Insights Grid */}
      <Section className="bg-[#F7F6F2] py-16 lg:py-24 border-t border-[#E4E2DA]">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingInsights.map((insight) => (
              <div key={insight.id} className="lift group flex flex-col bg-white border border-[#E4E2DA] rounded-2xl overflow-hidden hover:border-[#167c70] transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={insight.imageUrl} 
                    alt={insight.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, calc(100vw - 32px)"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#167c70] border border-[#E4E2DA] shadow-xs">
                    {insight.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 mb-3 text-xs text-zinc-500">
                    <div className="flex items-center gap-1 font-medium"><Calendar className="w-3 h-3" /> {insight.dateLabel}</div>
                    <div className="flex items-center gap-1 font-medium"><Clock className="w-3 h-3" /> {insight.readTime}</div>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2A26] mb-2 group-hover:text-[#167c70] transition-colors line-clamp-2">
                    {insight.title}
                  </h3>
                  <p className="text-zinc-600 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed font-normal">
                    {insight.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#E4E2DA] text-xs text-zinc-500 mt-auto">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full overflow-hidden border border-[#E4E2DA] bg-[#FAF9F5] flex items-center justify-center shrink-0">
                        <Image 
                          src="/images/author/hulm-editorial-team.png" 
                          alt={insight.author} 
                          width={20}
                          height={20}
                          className="object-contain p-0.5" 
                        />
                      </div>
                      <span className="font-medium text-zinc-700">{insight.author}</span>
                    </div>
                    <Link href={`/blog/${insight.slug}/`} className="inline-flex items-center text-[#0067ff] font-semibold hover:text-[#0052cc] transition-colors">
                      Read Article <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <FinalCta />
    </div>
  );
}
