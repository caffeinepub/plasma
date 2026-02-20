import { useShoeListings } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Catalogue() {
  const { data: listings, isLoading, error } = useShoeListings();

  return (
    <div className="min-h-screen py-12 lg:py-20 animate-slide-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl mb-4">
            OUR <span className="text-primary">COLLECTION</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our latest footwear designed for performance and style
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground font-display text-xl">LOADING COLLECTION...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertTitle className="font-display text-xl">ERROR</AlertTitle>
            <AlertDescription>
              Failed to load shoe listings. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {/* Empty State */}
        {!isLoading && !error && listings && listings.length === 0 && (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto bg-muted/30 border-4 border-accent p-12">
              <h3 className="font-display text-3xl mb-4">NO SHOES YET</h3>
              <p className="text-muted-foreground">
                Our collection is being curated. Check back soon for amazing footwear!
              </p>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !error && listings && listings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {listings.map((listing) => (
              <ProductCard key={listing.id.toString()} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

