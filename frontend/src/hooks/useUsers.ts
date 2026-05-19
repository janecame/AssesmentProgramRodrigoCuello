import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/usersApi';
import type { User } from '../types';

export const usersQueryKey = ['users'] as const;

export function useUsers() {
  return useQuery<User[], Error>({
    queryKey: usersQueryKey,
    queryFn: fetchUsers,
  });
}
