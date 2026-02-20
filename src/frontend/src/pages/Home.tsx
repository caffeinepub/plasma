import { Link } from '@tanstack/react-router';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="animate-slide-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border-2 border-primary text-primary font-display text-sm tracking-wider">
                  <Zap size={16} />
                  NEW COLLECTION 2026
                </span>
              </div>
              
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-none text-foreground">
                STEP INTO
                <br />
                <span className="text-primary">THE FUTURE</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Experience the perfect fusion of cutting-edge technology and timeless design. 
                Plasma shoes are engineered for those who refuse to compromise.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/catalogue">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto font-display text-lg tracking-wide px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground group"
                  >
                    EXPLORE COLLECTION
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full sm:w-auto font-display text-lg tracking-wide px-8 py-6 border-2 border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    CONTACT US
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden border-4 border-accent shadow-brutal">
                <img
                  src="/assets/generated/hero-banner.dim_1200x400.png"
                  alt="Plasma Shoes Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/40 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl sm:text-6xl mb-4">
              WHY <span className="text-primary">PLASMA</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovation meets craftsmanship in every pair
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card border-4 border-accent p-8 hover:shadow-brutal-sm transition-all group">
              <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Zap size={32} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4">PERFORMANCE</h3>
              <p className="text-muted-foreground leading-relaxed">
                Advanced cushioning technology and responsive materials deliver unmatched comfort and energy return with every step.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card border-4 border-accent p-8 hover:shadow-brutal-sm transition-all group">
              <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Shield size={32} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4">DURABILITY</h3>
              <p className="text-muted-foreground leading-relaxed">
                Premium materials and reinforced construction ensure your Plasma shoes stand the test of time and intense use.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card border-4 border-accent p-8 hover:shadow-brutal-sm transition-all group">
              <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Sparkles size={32} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4">STYLE</h3>
              <p className="text-muted-foreground leading-relaxed">
                Bold designs that make a statement. From street to sport, Plasma shoes elevate your look wherever you go.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mb-6">
            READY TO ELEVATE
            <br />
            YOUR GAME?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
            Discover our full collection of performance footwear designed for champions.
          </p>
          <Link to="/catalogue">
            <Button 
              size="lg"
              className="font-display text-lg tracking-wide px-10 py-6 bg-accent text-accent-foreground hover:bg-accent/90 group"
            >
              VIEW ALL SHOES
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

