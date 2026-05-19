import { useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addressInputSchema, type AddressInputValues } from '../schemas';
import type { Address } from '../types';

interface AddressFormDialogProps {
  open: boolean;
  address?: Address | null;
  onClose: () => void;
  onSubmit: (body: AddressInputValues) => Promise<void>;
  saving?: boolean;
}

const EMPTY: AddressInputValues = { street: '', city: '', state: '', zipCode: '' };

export function AddressFormDialog({
  open,
  address,
  onClose,
  onSubmit,
  saving = false,
}: AddressFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressInputValues>({
    resolver: zodResolver(addressInputSchema),
    defaultValues: EMPTY,
  });

  useEffect(() => {
    if (open) {
      reset(
        address
          ? {
            street: address.street,
            city: address.city,
            state: address.state,
            zipCode: address.zipCode,
          }
          : EMPTY,
      );
    }
  }, [open, address, reset]);

  const submit = handleSubmit(async (values) => {
    await onSubmit(values);
    onClose();
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogTitle>{address ? 'Edit Address' : 'Add Address'}</DialogTitle>
      <Box component='form' onSubmit={submit} noValidate>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label='Street'
              fullWidth
              {...register('street')}
              error={Boolean(errors.street)}
              helperText={errors.street?.message}
            />
            <TextField
              label='City'
              fullWidth
              {...register('city')}
              error={Boolean(errors.city)}
              helperText={errors.city?.message}
            />
            <TextField
              label='State'
              fullWidth
              {...register('state')}
              error={Boolean(errors.state)}
              helperText={errors.state?.message}
            />
            <TextField
              label='Zip Code'
              fullWidth
              {...register('zipCode')}
              error={Boolean(errors.zipCode)}
              helperText={errors.zipCode?.message}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={saving} type='button'>
            Cancel
          </Button>
          <Button type='submit' variant='contained' disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
