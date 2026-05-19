import { useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { AddressCard } from './AddressCard';
import { AddressFormDialog } from './AddressFormDialog';
import type { AddressInputValues } from '../schemas';
import type { Address } from '../types';

interface AddressListProps {
  addresses: Address[];
  onAdd: (body: AddressInputValues) => Promise<void>;
  onEdit: (id: number, body: AddressInputValues) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  saving?: boolean;
}

export function AddressList({
  addresses,
  onAdd,
  onEdit,
  onDelete,
  saving = false,
}: AddressListProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);

  const handleOpenCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (address: Address) => {
    setEditing(address);
    setDialogOpen(true);
  };

  const handleClose = () => {
    setDialogOpen(false);
    setEditing(null);
  };

  const handleSubmit = async (body: AddressInputValues) => {
    if (editing) {
      await onEdit(editing.id, body);
    } else {
      await onAdd(body);
    }
  };

  const handleDelete = async (address: Address) => {
    const confirmed = window.confirm('Delete this address?');
    if (!confirmed) return;
    await onDelete(address.id);
  };

  return (
    <Box>
      <Stack direction='row' justifyContent='space-between' alignItems='center' sx={{ mb: 2 }}>
        <Typography variant='h6'>Addresses</Typography>
        <Button variant='outlined' startIcon={<AddIcon />} onClick={handleOpenCreate}>
          Add Address
        </Button>
      </Stack>

      {addresses.length === 0 ? (
        <Typography variant='body2' color='text.secondary'>
          No addresses yet.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </Stack>
      )}

      <AddressFormDialog
        open={dialogOpen}
        address={editing}
        onClose={handleClose}
        onSubmit={handleSubmit}
        saving={saving}
      />
    </Box>
  );
}
