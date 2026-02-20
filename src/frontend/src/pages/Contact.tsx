import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Contact() {
  return (
    <div className="min-h-screen py-12 lg:py-20 animate-slide-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl mb-4">
            GET IN <span className="text-primary">TOUCH</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions? We're here to help you find the perfect pair.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <Card className="border-4 border-accent shadow-brutal-sm">
              <CardHeader>
                <CardTitle className="font-display text-3xl">CONTACT INFO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl mb-1">EMAIL</h3>
                    <a 
                      href="mailto:info@plasmashoes.com" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      info@plasmashoes.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl mb-1">PHONE</h3>
                    <a 
                      href="tel:+1-555-PLASMA-1" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +1 (555) PLASMA-1
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl mb-1">ADDRESS</h3>
                    <p className="text-muted-foreground">
                      123 Innovation Drive
                      <br />
                      Tech Valley, CA 94025
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl mb-1">HOURS</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 4:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Company Details */}
            <Card className="border-4 border-accent shadow-brutal-sm">
              <CardHeader>
                <CardTitle className="font-display text-3xl">ABOUT PLASMA</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2020, Plasma has been at the forefront of athletic footwear innovation. 
                  Our mission is to create shoes that don't just meet expectations—they exceed them.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every pair of Plasma shoes is crafted with precision engineering and premium materials, 
                  ensuring that athletes and enthusiasts alike can perform at their peak while looking their best.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe in sustainability, quality, and pushing the boundaries of what's possible 
                  in footwear design. Join us on our journey to redefine performance.
                </p>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-display text-xl mb-3">FOLLOW US</h3>
                  <div className="flex gap-4">
                    <a 
                      href="#" 
                      className="w-12 h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                      aria-label="Instagram"
                    >
                      <span className="font-display text-lg">IG</span>
                    </a>
                    <a 
                      href="#" 
                      className="w-12 h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                      aria-label="Twitter"
                    >
                      <span className="font-display text-lg">X</span>
                    </a>
                    <a 
                      href="#" 
                      className="w-12 h-12 bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                      aria-label="Facebook"
                    >
                      <span className="font-display text-lg">FB</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <Card className="border-4 border-accent shadow-brutal-sm">
            <CardContent className="p-0">
              <div className="aspect-[21/9] bg-muted/30 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="font-display text-2xl text-muted-foreground">MAP LOCATION</p>
                  <p className="text-sm text-muted-foreground mt-2">123 Innovation Drive, Tech Valley, CA</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

