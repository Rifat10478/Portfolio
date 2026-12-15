export const projects = [
  { number: '01', title: 'Hospital Management System', category: 'Full-stack system', description: 'A role-based healthcare workflow platform connecting clinical operations to a responsive interface.', image: '/projects/hospital-management-system.png', githubUrl: 'https://github.com/Rifat10478/Hospital-Management-System',liveUrl: 'https://hospital-management-system-rosy-sigma.vercel.app/', tech: ['Django REST Framework', 'React', 'MySQL', 'JWT'], features: ['Role-based access for administrators, doctors, patients & receptionists', 'Appointments, prescriptions, medicines and billing workflows', 'Relational data model and REST API integration'] },
  { number: '02', title: 'WiscPulse Business Directory', category: 'Django application', description: 'A searchable business directory designed to make local discovery more useful and structured.', image: '/projects/wiscpulse-business-directory.png', githubUrl: 'https://github.com/Rifat10478/WiscPulse-Business-Directory',liveUrl: 'https://wiscpulse-business-directory-7.onrender.com/', tech: ['Django', 'Python', 'JavaScript', 'CSS'], features: ['Business listings organised by category', 'Search and filtering experiences', 'Details, reviews, forms and authentication'] },
  { number: '03', title: 'React Interfaces', category: 'Frontend development', description: 'Responsive React projects exploring reusable components, state and clear user interactions.', image: '/projects/react-interfaces.png', githubUrl: 'https://github.com/Rifat10478/React-Shop', liveUrl: 'https://react-shop-rho-six.vercel.app/', tech: ['React', 'JavaScript', 'HTML5', 'CSS3'], features: ['Reusable UI component design', 'Hooks and interactive state', 'Responsive layouts across screen sizes'] },
  { number: '04', title: 'Weather Watch', category: 'Frontend weather application', description: 'A responsive weather dashboard providing real-time weather, hourly forecasts, and 7-day forecasts with location-based search and personalized weather preferences.', image: '/projects/weather-watch.png', githubUrl: 'https://github.com/Rifat10478/Weather_Watch', liveUrl: 'https://weather-watch-hazel.vercel.app/', tech: ['React', 'Vite', 'Tailwind CSS', 'React Query', 'Weather API'], features: ['Search weather by city and detect current location using browser geolocation', 'Real-time current weather, hourly forecast, and 7-day weather forecast', 'Temperature unit switching between °C and °F with saved preferences', 'Favorite cities and recent search history using LocalStorage', 'Responsive mobile and desktop UI with weather-based visual themes', 'Loading skeletons, error handling, and accessible interactive components'] },
  {
  number: '05',
  title: 'TaskFlow',
  category: 'Full-Stack Task Management Application',
  description: 'A full-stack Todo Management System that allows users to organize daily tasks, manage priorities, track progress, and stay productive with secure authentication and an intuitive dashboard.',
  image: '/projects/taskflow.png',
  githubUrl: 'https://github.com/Rifat10478/TODOFlow',
  liveUrl: 'https://todo-flow-rosy.vercel.app/',
  tech: [
    'React',
    'Vite',
    'Django',
    'Django REST Framework',
    'SQLite',
    'JWT Authentication',
    'Axios',
    'CSS'
  ],
  features: [
    'Create, edit, delete, and manage personal tasks',
    'Mark tasks as completed or pending with one click',
    'Set task priorities including Low, Medium, and High',
    'Set due dates and manage task deadlines',
    'Search and filter tasks by title, priority, and status',
    'User registration and secure JWT-based authentication',
    'Personal dashboard with total, completed, and pending task statistics',
    'REST API integration between React frontend and Django backend',
    'Responsive user interface for desktop, tablet, and mobile devices'
  ]
},
]
export const skills = [{title:'Backend systems', items:'Django · Django REST Framework · REST APIs · JWT'}, {title:'Frontend interfaces', items:'React · React Router · JavaScript · Responsive design'}, {title:'Data & tools', items:'MySQL · SQLite · Django ORM · Git · Postman · Vite'}]
