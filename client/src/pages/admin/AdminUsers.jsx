import { Card, CardContent, IconButton, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Block, Delete } from '@mui/icons-material';

const users = [
  { id: 1, name: 'Maya Shah', email: 'maya@example.com', role: 'user', status: 'Active' },
  { id: 2, name: 'Aarav Mehta', email: 'aarav@example.com', role: 'admin', status: 'Active' },
  { id: 3, name: 'Nina Kapoor', email: 'nina@example.com', role: 'user', status: 'Blocked' }
];

export default function AdminUsers() {
  return <Card><CardContent><Typography variant="h4" mb={3}>User Management</Typography><DataGrid rows={users} columns={[{ field: 'name', headerName: 'Name', flex: 1 }, { field: 'email', headerName: 'Email', flex: 1 }, { field: 'role', headerName: 'Role', flex: 1 }, { field: 'status', headerName: 'Status', flex: 1 }, { field: 'actions', headerName: 'Actions', flex: 1, renderCell: () => <><IconButton color="warning"><Block /></IconButton><IconButton color="error"><Delete /></IconButton></> }]} autoHeight sx={{ border: 0 }} /></CardContent></Card>;
}
