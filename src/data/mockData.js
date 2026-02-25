export const USERS = [
  { id: 'u1', name: 'Alice Johnson', email: 'alice@example.com', role: 'user', avatar: 'https://picsum.photos/seed/alice/100/100' },
  { id: 'p1', name: 'John Doe', email: 'john@pro.com', role: 'professional', avatar: 'https://picsum.photos/seed/john/100/100', category: 'Electrician', rating: 4.8, reviews: 124, price: 50, bio: 'Expert electrician with 10 years of experience in residential and commercial wiring.' },
  { id: 'p2', name: 'Sarah Smith', email: 'sarah@pro.com', role: 'professional', avatar: 'https://picsum.photos/seed/sarah/100/100', category: 'Tutor', rating: 4.9, reviews: 89, price: 40, bio: 'Mathematics tutor specializing in calculus and algebra for high school students.' },
  { id: 'p3', name: 'Mike Ross', email: 'mike@pro.com', role: 'professional', avatar: 'https://picsum.photos/seed/mike/100/100', category: 'Plumber', rating: 4.7, reviews: 56, price: 60, bio: 'Professional plumber handling emergency repairs, installations, and maintenance.' },
  { id: 'a1', name: 'Admin User', email: 'admin@prohire.com', role: 'admin', avatar: 'https://picsum.photos/seed/admin/100/100' },
  { id: 's1', name: 'Support Agent', email: 'support@prohire.com', role: 'support', avatar: 'https://picsum.photos/seed/support/100/100' },
];

export const SERVICES = [
  { id: 's1', professionalId: 'p1', title: 'Home Rewiring', description: 'Complete home electrical rewiring with safety certification.', price: 500, category: 'Electrician' },
  { id: 's2', professionalId: 'p1', title: 'Outlet Installation', description: 'Installation of new electrical outlets or replacement of old ones.', price: 50, category: 'Electrician' },
  { id: 's3', professionalId: 'p2', title: 'Calculus Tutoring', description: 'One-on-one calculus sessions for advanced students.', price: 45, category: 'Tutor' },
  { id: 's4', professionalId: 'p3', title: 'Leak Repair', description: 'Fixing leaky faucets, pipes, and toilets.', price: 80, category: 'Plumber' },
];

export const REQUESTS = [
  { id: 'r1', userId: 'u1', professionalId: 'p1', serviceId: 's1', status: 'pending', date: '2024-03-20', message: 'Need rewiring for my new kitchen.' },
  { id: 'r2', userId: 'u1', professionalId: 'p2', serviceId: 's3', status: 'accepted', date: '2024-03-22', message: 'Looking for help with my upcoming exam.' },
];

export const FEEDBACK = [
  { id: 'f1', userId: 'u1', professionalId: 'p1', rating: 5, comment: 'Excellent work, very professional!', date: '2024-02-15' },
  { id: 'f2', userId: 'u1', professionalId: 'p2', rating: 4, comment: 'Very helpful tutor.', date: '2024-02-10' },
];

export const QUERIES = [
  { id: 'q1', userId: 'u1', subject: 'Payment Issue', message: 'My payment was deducted but the request is still pending.', status: 'open', date: '2024-03-18' },
];
