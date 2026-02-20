import { type ShoeListing } from '../backend';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  listing: ShoeListing;
}

// Map imageId to actual product images
const getProductImage = (imageId: bigint): string => {
  const id = Number(imageId);
  const imageMap: Record<number, string> = {
    1: '/assets/generated/product-shoe-1.dim_400x400.png',
    2: '/assets/generated/product-shoe-2.dim_400x400.png',
    3: '/assets/generated/product-shoe-3.dim_400x400.png',
  };
  
  // Cycle through available images if imageId is higher
  const imageIndex = ((id - 1) % 3) + 1;
  return imageMap[imageIndex] || imageMap[1];
};

export default function ProductCard({ listing }: ProductCardProps) {
  const imageUrl = getProductImage(listing.imageId);
  const price = Number(listing.price);

  return (
    <Card className="group border-4 border-accent hover:shadow-brutal-sm transition-all overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={imageUrl}
          alt={listing.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <Badge className="bg-primary text-primary-foreground font-display text-xs tracking-wider">
            NEW
          </Badge>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-6">
        <h3 className="font-display text-2xl mb-2 group-hover:text-primary transition-colors">
          {listing.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          ID: {listing.id.toString()}
        </p>
      </CardContent>

      {/* Footer */}
      <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Price</p>
          <p className="font-display text-3xl text-primary">
            ${price.toFixed(2)}
          </p>
        </div>
        <div className="w-12 h-12 bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-colors cursor-pointer">
          <span className="font-display text-xl">→</span>
        </div>
      </CardFooter>
    </Card>
  );
}

