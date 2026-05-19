import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import { AddressList } from '../components/AddressList';
import { UserProfileForm } from '../components/UserProfileForm';
import {
  useAddAddress,
  useDeleteAddress,
  useUpdateAddress,
  useUpdateUser,
  useUser,
} from '../hooks/useUserDetail';
import type { AddressInputValues, UserUpdateValues } from '../schemas';

interface ToastState {
  open: boolean;
  message: string;
  severity: 'success' | 'error';
}

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = id ? Number(id) : null;

  const { data: user, isLoading, error } = useUser(userId);
  const updateUserMutation = useUpdateUser(userId ?? -1);
  const addAddressMutation = useAddAddress(userId ?? -1);
  const updateAddressMutation = useUpdateAddress(userId ?? -1);
  const deleteAddressMutation = useDeleteAddress(userId ?? -1);

  const [toast, setToast] = useState<ToastState>({ open: false, message: '', severity: 'success' });

  const showToast = (message: string, severity: ToastState['severity']) => {
    setToast({ open: true, message, severity });
  };

  const handleSaveProfile = async (body: UserUpdateValues) => {
    try {
      await updateUserMutation.mutateAsync(body);
      showToast('Profile updated', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save profile', 'error');
    }
  };

  const handleAddAddress = async (body: AddressInputValues) => {
    try {
      await addAddressMutation.mutateAsync(body);
      showToast('Address added', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to add address', 'error');
    }
  };

  const handleEditAddress = async (addressId: number, body: AddressInputValues) => {
    try {
      await updateAddressMutation.mutateAsync({ id: addressId, body });
      showToast('Address updated', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update address', 'error');
    }
  };

  const handleDeleteAddress = async (addressId: number) => {
    try {
      await deleteAddressMutation.mutateAsync(addressId);
      showToast('Address removed', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete address', 'error');
    }
  };

  return (
    <Container maxWidth='md' sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ mb: 2 }}>
        Back to users
      </Button>

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && !isLoading && (
        <Alert severity='error' sx={{ my: 2 }}>
          {error.message}
        </Alert>
      )}

      {!isLoading && !error && user && (
        <Stack spacing={3}>
          <Typography variant='h4'>
            {user.firstName} {user.lastName}
          </Typography>

          <Paper sx={{ p: 3 }}>
            <Typography variant='h6' gutterBottom>
              Profile
            </Typography>
            <UserProfileForm
              user={user}
              onSave={handleSaveProfile}
              saving={updateUserMutation.isPending}
            />
          </Paper>

          <Paper sx={{ p: 3 }}>
            <AddressList
              addresses={user.addresses}
              onAdd={handleAddAddress}
              onEdit={handleEditAddress}
              onDelete={handleDeleteAddress}
              saving={
                addAddressMutation.isPending ||
                updateAddressMutation.isPending ||
                deleteAddressMutation.isPending
              }
            />
          </Paper>
        </Stack>
      )}

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          variant='filled'
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
