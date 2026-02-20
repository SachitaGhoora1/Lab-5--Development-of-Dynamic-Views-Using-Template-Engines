import express from 'express';
import { 
    renderHome,
    renderClientsList,
    renderClientDetails,
    renderCreateForm,
    createClient,
    renderEditForm,
    updateClient,
    renderDeleteConfirmation,
    deleteClient,
    apiGetClients,
    apiGetClientById,
    apiCreateClient,
    apiUpdateClient,
    apiDeleteClient
} from '../controllers/clientController.js';

const router = express.Router();

// ========== SSR Routes (EJS Pages) ==========

// Home
router.get('/', renderHome);

// IMPORTANT: CREATE routes must come BEFORE /clients/:id
router.get('/clients/create/new', renderCreateForm);  // Show form
router.post('/clients/create', createClient);         // Process form

// READ routes
router.get('/clients', renderClientsList);            // List all
router.get('/clients/:id', renderClientDetails);      // Single client - THIS MUST BE LAST

// UPDATE routes
router.get('/clients/:id/edit', renderEditForm);      // Show edit form
router.post('/clients/:id/update', updateClient);     // Process edit

// DELETE routes
router.get('/clients/:id/delete', renderDeleteConfirmation);  // Show delete confirmation
router.post('/clients/:id/delete', deleteClient);             // Process delete

// ========== API Routes (JSON) ==========
router.get('/api/clients', apiGetClients);
router.get('/api/clients/:id', apiGetClientById);
router.post('/api/clients', apiCreateClient);
router.put('/api/clients/:id', apiUpdateClient);
router.delete('/api/clients/:id', apiDeleteClient);

export default router;
