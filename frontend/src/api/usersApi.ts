import { apiClient } from './client';
import type { Address, AddressInput, User, UserUpdate } from '../types';

export async function fetchUsers(): Promise<User[]> {
  const { data } = await apiClient.get<User[]>('/users');
  return data;
}

export async function fetchUser(id: number): Promise<User> {
  const { data } = await apiClient.get<User>(`/users/${id}`);
  return data;
}

export async function updateUser(id: number, body: UserUpdate): Promise<User> {
  const { data } = await apiClient.put<User>(`/users/${id}`, body);
  return data;
}

export async function addAddress(userId: number, body: AddressInput): Promise<Address> {
  const { data } = await apiClient.post<Address>(`/users/${userId}/addresses`, body);
  return data;
}

export async function updateAddress(id: number, body: AddressInput): Promise<Address> {
  const { data } = await apiClient.put<Address>(`/addresses/${id}`, body);
  return data;
}

export async function deleteAddress(id: number): Promise<void> {
  await apiClient.delete(`/addresses/${id}`);
}
