// Explicit export permissions. Keys are film frame IDs, values are local
// asset paths. Public viewing permission alone does not enable PNG export.
export const exportPhotos = {
  // DSC07053: 'assets/thumbs/city/DSC07053.webp',
};

export const souvenirTemplates = [
  { id: 'admission', title: 'The Archive Ticket', edition: 'SY–SOUVENIR–001', type: 'ticket', size: [2080, 900] },
  { id: 'contact', title: 'The Film Contact Card', edition: 'SY–SOUVENIR–002', type: 'contact', size: [2080, 1130], minimum: 2 },
  { id: 'postcard', title: 'The Postcard', edition: 'SY–SOUVENIR–003', type: 'postcard', size: [1920, 1280], minimum: 1 },
  { id: 'workbench-stamp', title: 'The Workbench Stamp', edition: 'SY–SOUVENIR–004', type: 'stamp', size: [1800, 1800], room: 'The Workbench', mark: 'workbench' },
  { id: 'late-ticket', title: 'The Late-Night Ticket', edition: 'SY–SOUVENIR–005', type: 'ticket', size: [2080, 900], evening: true },
  { id: 'film-stamp', title: 'The Film Archive Stamp', edition: 'SY–SOUVENIR–006', type: 'stamp', size: [1800, 1800], room: 'The Film Archive', mark: 'film' },
];
