export interface Address {
  id: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  userId: number;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  addresses: Address[];
}

export type UserUpdate = Pick<User, 'email' | 'firstName' | 'lastName'>;

export type AddressInput = Omit<Address, 'id' | 'userId'>;
