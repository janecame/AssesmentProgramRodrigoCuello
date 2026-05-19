import { useEffect } from 'react';
import { Box, Button, Stack, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userUpdateSchema, type UserUpdateValues } from '../schemas';
import type { User } from '../types';

interface UserProfileFormProps {
  user: User;
  onSave: (body: UserUpdateValues) => Promise<void>;
  saving?: boolean;
}

export function UserProfileForm({ user, onSave, saving = false }: UserProfileFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UserUpdateValues>({
    resolver: zodResolver(userUpdateSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    },
  });

  useEffect(() => {
    reset({ firstName: user.firstName, lastName: user.lastName, email: user.email });
  }, [user.firstName, user.lastName, user.email, reset]);

  const onSubmit = handleSubmit(async (values) => {
    await onSave(values);
  });

  return (
    <Box component='form' onSubmit={onSubmit} noValidate>
      <Stack spacing={2}>
        <TextField
          label='First Name'
          fullWidth
          {...register('firstName')}
          error={Boolean(errors.firstName)}
          helperText={errors.firstName?.message}
        />
        <TextField
          label='Last Name'
          fullWidth
          {...register('lastName')}
          error={Boolean(errors.lastName)}
          helperText={errors.lastName?.message}
        />
        <TextField
          label='Email'
          type='email'
          fullWidth
          {...register('email')}
          error={Boolean(errors.email)}
          helperText={errors.email?.message}
        />
        <Box>
          <Button type='submit' variant='contained' disabled={!isDirty || saving}>
            {saving ? 'Saving…' : 'Save'}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
