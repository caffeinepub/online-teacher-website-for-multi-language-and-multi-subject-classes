import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TeacherProfile } from '../backend';

export function useGetTeacherProfile() {
  const { actor, isFetching } = useActor();

  return useQuery<TeacherProfile>({
    queryKey: ['teacherProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getTeacherProfile();
    },
    enabled: !!actor && !isFetching,
  });
}
