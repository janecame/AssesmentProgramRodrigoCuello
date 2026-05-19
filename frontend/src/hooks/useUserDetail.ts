import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addAddress as addAddressApi,
  deleteAddress as deleteAddressApi,
  fetchUser,
  updateAddress as updateAddressApi,
  updateUser as updateUserApi,
} from '../api/usersApi';
import { usersQueryKey } from './useUsers';
import type { Address, AddressInput, User, UserUpdate } from '../types';

export const userQueryKey = (id: number) => ['users', id] as const;

export function useUser(id: number | null) {
  return useQuery<User, Error>({
    queryKey: userQueryKey(id ?? -1),
    queryFn: () => fetchUser(id as number),
    enabled: id !== null && !Number.isNaN(id),
  });
}

export function useUpdateUser(userId: number) {
  const queryClient = useQueryClient();
  return useMutation<User, Error, UserUpdate, { previous?: User }>({
    mutationFn: (body) => updateUserApi(userId, body),
    onMutate: async (body) => {
      await queryClient.cancelQueries({ queryKey: userQueryKey(userId) });
      const previous = queryClient.getQueryData<User>(userQueryKey(userId));
      if (previous) {
        queryClient.setQueryData<User>(userQueryKey(userId), { ...previous, ...body });
      }
      return { previous };
    },
    onError: (_err, _body, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(userQueryKey(userId), ctx.previous);
      }
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<User>(userQueryKey(userId), (current) =>
        current ? { ...current, ...updated } : current,
      );
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
    },
  });
}

export function useAddAddress(userId: number) {
  const queryClient = useQueryClient();
  return useMutation<Address, Error, AddressInput, { previous?: User; tempId: number }>({
    mutationFn: (body) => addAddressApi(userId, body),
    onMutate: async (body) => {
      await queryClient.cancelQueries({ queryKey: userQueryKey(userId) });
      const previous = queryClient.getQueryData<User>(userQueryKey(userId));
      const tempId = -Date.now();
      if (previous) {
        const optimistic: Address = { ...body, id: tempId, userId };
        queryClient.setQueryData<User>(userQueryKey(userId), {
          ...previous,
          addresses: [...previous.addresses, optimistic],
        });
      }
      return { previous, tempId };
    },
    onError: (_err, _body, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(userQueryKey(userId), ctx.previous);
      }
    },
    onSuccess: (created, _body, ctx) => {
      queryClient.setQueryData<User>(userQueryKey(userId), (current) => {
        if (!current) return current;
        const addresses = current.addresses.map((a) =>
          a.id === ctx?.tempId ? created : a,
        );
        return { ...current, addresses };
      });
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
    },
  });
}

export function useUpdateAddress(userId: number) {
  const queryClient = useQueryClient();
  return useMutation<
    Address,
    Error,
    { id: number; body: AddressInput },
    { previous?: User }
  >({
    mutationFn: ({ id, body }) => updateAddressApi(id, body),
    onMutate: async ({ id, body }) => {
      await queryClient.cancelQueries({ queryKey: userQueryKey(userId) });
      const previous = queryClient.getQueryData<User>(userQueryKey(userId));
      if (previous) {
        queryClient.setQueryData<User>(userQueryKey(userId), {
          ...previous,
          addresses: previous.addresses.map((a) =>
            a.id === id ? { ...a, ...body } : a,
          ),
        });
      }
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(userQueryKey(userId), ctx.previous);
      }
    },
    onSuccess: (updated) => {
      queryClient.setQueryData<User>(userQueryKey(userId), (current) => {
        if (!current) return current;
        return {
          ...current,
          addresses: current.addresses.map((a) => (a.id === updated.id ? updated : a)),
        };
      });
    },
  });
}

export function useDeleteAddress(userId: number) {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number, { previous?: User }>({
    mutationFn: (id) => deleteAddressApi(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: userQueryKey(userId) });
      const previous = queryClient.getQueryData<User>(userQueryKey(userId));
      if (previous) {
        queryClient.setQueryData<User>(userQueryKey(userId), {
          ...previous,
          addresses: previous.addresses.filter((a) => a.id !== id),
        });
      }
      return { previous };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(userQueryKey(userId), ctx.previous);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
    },
  });
}
