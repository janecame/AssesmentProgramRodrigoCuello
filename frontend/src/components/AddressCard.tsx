import { Box, IconButton, Paper, Stack, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import type { Address } from '../types';

interface AddressCardProps {
  address: Address;
  onEdit: (address: Address) => void;
  onDelete: (address: Address) => void;
}

export function AddressCard({ address, onEdit, onDelete }: AddressCardProps) {
  return (
    <Paper variant='outlined' sx={{ p: 2 }}>
      <Stack direction='row' justifyContent='space-between' alignItems='flex-start' spacing={2}>
        <Box>
          <Typography variant='body1'>{address.street}</Typography>
          <Typography variant='body2' color='text.secondary'>
            {address.city}, {address.state} {address.zipCode}
          </Typography>
        </Box>
        <Stack direction='row' spacing={1}>
          <IconButton size='small' onClick={() => onEdit(address)} aria-label='edit address'>
            <EditIcon fontSize='small' />
          </IconButton>
          <IconButton
            size='small'
            color='error'
            onClick={() => onDelete(address)}
            aria-label='delete address'
          >
            <DeleteIcon fontSize='small' />
          </IconButton>
        </Stack>
      </Stack>
    </Paper>
  );
}
