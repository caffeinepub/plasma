import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type ShoeListing } from '../backend';

export function useShoeListings() {
  const { actor, isFetching } = useActor();

  return useQuery<ShoeListing[]>({
    queryKey: ['shoeListings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllListings();
    },
    enabled: !!actor && !isFetching,
  });
}

