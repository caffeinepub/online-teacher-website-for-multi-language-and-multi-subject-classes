import { useGetTeacherProfile } from './useQueries';
import { teacherProfileFallback } from '../content/teacherProfileFallback';

export function useTeacherProfile() {
  const query = useGetTeacherProfile();

  // Use fallback data if backend data is not available or loading
  const data = query.data || teacherProfileFallback;

  return {
    ...query,
    data,
  };
}
