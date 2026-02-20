import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// ES module __dirname replacement
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper functions
const loadClients = () => {
  const dataPath = path.join(__dirname, "..", "data", "clients.json");
  const raw = fs.readFileSync(dataPath, "utf-8");
  const parsed = JSON.parse(raw);
  // Handle both array format and object with clients property
  return Array.isArray(parsed) ? parsed : (parsed.clients || []);
};

const saveClients = (clients) => {
  const dataPath = path.join(__dirname, "..", "data", "clients.json");
  const data = { clients }; // Save as object with clients property
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), "utf-8");
};

const findClientById = (clients, id) =>
  clients.find(c => String(c.id) === String(id));

const generateNewId = (clients) => {
  const maxId = clients.reduce((max, client) => Math.max(max, client.id), 0);
  return maxId + 1;
};

// SSR: Home - UPDATED with message property
export const renderHome = (req, res) => {
  res.render("pages/home", {
    title: "Welcome - NorthStar Advisory Services",
    message: "This portal demonstrates dynamic server-side rendering using EJS layouts and partials. JSON APIs are available for an AngularJS frontend that will be added later.",
    currentPage: 'home',
    now: new Date().toLocaleString()
  });
};

// SSR: Clients list (READ - All)
export const renderClientsList = (req, res) => {
  const clients = loadClients();

  res.render("pages/clients", {
    title: "Client Records",
    clients: clients,
    totalClients: clients.length,
    currentPage: 'clients',
    now: new Date().toLocaleString()
  });
};

// SSR: Client details (READ - Single)
export const renderClientDetails = (req, res) => {
  const clients = loadClients();
  const client = findClientById(clients, req.params.id);
  
  if (!client) {
    return res.status(404).render("pages/notFound", {
      title: "Client Not Found",
      message: `No client record found for id: ${req.params.id}`,
      currentPage: 'error',
      now: new Date().toLocaleString()
    });
  }

  res.render("pages/clientDetails", {
    title: `Client Profile: ${client.fullName}`,
    client: client,
    currentPage: 'clientDetails',
    now: new Date().toLocaleString()
  });
};

// SSR: Show create form (CREATE - GET)
export const renderCreateForm = (req, res) => {
  res.render("pages/clientForm", {
    title: "Add New Client",
    client: {},
    formAction: '/clients/create',
    formMethod: 'POST',
    buttonText: 'Create Client',
    currentPage: 'clients',
    now: new Date().toLocaleString()
  });
};

// SSR: Process create form (CREATE - POST)
export const createClient = (req, res) => {
  const clients = loadClients();
  
  // Create new client object from form data
  const newClient = {
    id: generateNewId(clients),
    fullName: req.body.fullName,
    email: req.body.email,
    riskCategory: req.body.riskCategory,
    createdDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    phone: req.body.phone || '',
    address: req.body.address || '',
    investmentAmount: parseFloat(req.body.investmentAmount) || 0,
    portfolioType: req.body.portfolioType
  };
  
  clients.push(newClient);
  saveClients(clients);
  
  res.redirect('/clients');
};

// SSR: Show edit form (UPDATE - GET)
export const renderEditForm = (req, res) => {
  const clients = loadClients();
  const client = findClientById(clients, req.params.id);
  
  if (!client) {
    return res.status(404).render("pages/notFound", {
      title: "Client Not Found",
      message: `No client record found for id: ${req.params.id}`,
      currentPage: 'error',
      now: new Date().toLocaleString()
    });
  }
  
  res.render("pages/clientForm", {
    title: `Edit Client: ${client.fullName}`,
    client: client,
    formAction: `/clients/${client.id}/update`,
    formMethod: 'POST',
    buttonText: 'Update Client',
    currentPage: 'clients',
    now: new Date().toLocaleString()
  });
};

// SSR: Process update form (UPDATE - POST)
export const updateClient = (req, res) => {
  const clients = loadClients();
  const clientIndex = clients.findIndex(c => String(c.id) === String(req.params.id));
  
  if (clientIndex === -1) {
    return res.status(404).render("pages/notFound", {
      title: "Client Not Found",
      message: `No client record found for id: ${req.params.id}`,
      currentPage: 'error',
      now: new Date().toLocaleString()
    });
  }
  
  // Update client with form data (preserve id and createdDate)
  clients[clientIndex] = {
    ...clients[clientIndex],
    fullName: req.body.fullName,
    email: req.body.email,
    riskCategory: req.body.riskCategory,
    phone: req.body.phone || '',
    address: req.body.address || '',
    investmentAmount: parseFloat(req.body.investmentAmount) || 0,
    portfolioType: req.body.portfolioType
  };
  
  saveClients(clients);
  res.redirect(`/clients/${req.params.id}`);
};

// SSR: Delete confirmation (DELETE - GET)
export const renderDeleteConfirmation = (req, res) => {
  const clients = loadClients();
  const client = findClientById(clients, req.params.id);
  
  if (!client) {
    return res.status(404).render("pages/notFound", {
      title: "Client Not Found",
      message: `No client record found for id: ${req.params.id}`,
      currentPage: 'error',
      now: new Date().toLocaleString()
    });
  }
  
  res.render("pages/clientDelete", {
    title: `Delete Client: ${client.fullName}`,
    client: client,
    currentPage: 'clients',
    now: new Date().toLocaleString()
  });
};

// SSR: Process delete (DELETE - POST)
export const deleteClient = (req, res) => {
  const clients = loadClients();
  const updatedClients = clients.filter(c => String(c.id) !== String(req.params.id));
  
  if (clients.length === updatedClients.length) {
    return res.status(404).render("pages/notFound", {
      title: "Client Not Found",
      message: `No client record found for id: ${req.params.id}`,
      currentPage: 'error',
      now: new Date().toLocaleString()
    });
  }
  
  saveClients(updatedClients);
  res.redirect('/clients');
};

// ========== API Routes (JSON) ==========

// API: all clients
export const apiGetClients = (req, res) => {
  const clients = loadClients();
  res.json({ total: clients.length, clients });
};

// API: client by id
export const apiGetClientById = (req, res) => {
  const clients = loadClients();
  const client = findClientById(clients, req.params.id);

  if (!client) {
    return res.status(404).json({ error: "Client Not Found", id: req.params.id });
  }

  res.json({ client });
};

// API: Create client
export const apiCreateClient = (req, res) => {
  const clients = loadClients();
  
  const newClient = {
    id: generateNewId(clients),
    fullName: req.body.fullName,
    email: req.body.email,
    riskCategory: req.body.riskCategory,
    createdDate: new Date().toISOString().split('T')[0],
    phone: req.body.phone || '',
    address: req.body.address || '',
    investmentAmount: parseFloat(req.body.investmentAmount) || 0,
    portfolioType: req.body.portfolioType
  };
  
  clients.push(newClient);
  saveClients(clients);
  
  res.status(201).json({ message: "Client created", client: newClient });
};

// API: Update client
export const apiUpdateClient = (req, res) => {
  const clients = loadClients();
  const clientIndex = clients.findIndex(c => String(c.id) === String(req.params.id));
  
  if (clientIndex === -1) {
    return res.status(404).json({ error: "Client Not Found", id: req.params.id });
  }
  
  clients[clientIndex] = {
    ...clients[clientIndex],
    fullName: req.body.fullName || clients[clientIndex].fullName,
    email: req.body.email || clients[clientIndex].email,
    riskCategory: req.body.riskCategory || clients[clientIndex].riskCategory,
    phone: req.body.phone || clients[clientIndex].phone,
    address: req.body.address || clients[clientIndex].address,
    investmentAmount: parseFloat(req.body.investmentAmount) || clients[clientIndex].investmentAmount,
    portfolioType: req.body.portfolioType || clients[clientIndex].portfolioType,
    id: parseInt(req.params.id) // Ensure id doesn't change
  };
  
  saveClients(clients);
  res.json({ message: "Client updated", client: clients[clientIndex] });
};

// API: Delete client
export const apiDeleteClient = (req, res) => {
  const clients = loadClients();
  const updatedClients = clients.filter(c => String(c.id) !== String(req.params.id));
  
  if (clients.length === updatedClients.length) {
    return res.status(404).json({ error: "Client Not Found", id: req.params.id });
  }
  
  saveClients(updatedClients);
  res.json({ message: "Client deleted", id: req.params.id });
};