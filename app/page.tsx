export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For TikTok Creators &amp; Social Media Managers
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Schedule Hashtags for{' '}
          <span className="text-[#58a6ff]">Optimal TikTok Reach</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Analyze hashtag performance trends and automatically schedule your posts with the best hashtag combinations — so every upload hits at peak visibility.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start for $11/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>

        <div className="grid grid-cols-3 gap-6 mt-16 text-center">
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">10x</div>
            <div className="text-sm text-[#8b949e] mt-1">Hashtag reach boost</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">500+</div>
            <div className="text-sm text-[#8b949e] mt-1">Hashtags tracked</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#58a6ff]">24/7</div>
            <div className="text-sm text-[#8b949e] mt-1">Trend monitoring</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="flex items-end gap-1 mb-4">
            <span className="text-5xl font-bold text-white">$11</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              'Hashtag performance analytics',
              'AI-powered scheduling recommendations',
              'Unlimited scheduled posts',
              'Trending hashtag alerts',
              'Competitor hashtag insights',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does hashtag scheduling work?</h3>
            <p className="text-[#8b949e] text-sm">Our system continuously monitors TikTok hashtag trends and analyzes engagement data. When you schedule a post, we recommend the highest-performing hashtag combinations for your niche and optimal posting times.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can cancel at any time from your account dashboard. You'll retain access until the end of your billing period with no additional charges.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">What TikTok niches are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support all major TikTok niches including lifestyle, fitness, beauty, gaming, education, food, and more. Our hashtag database covers 500+ categories and is updated daily.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} TikTok Hashtag Scheduler. All rights reserved.</p>
      </footer>
    </main>
  )
}
