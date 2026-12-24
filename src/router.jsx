import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StandardPage from './pages/StandardPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectPage from './pages/ProjectPage';
import BlogPage from './pages/BlogPage';
import PostPage from './pages/PostPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const pages = [
  { index: true, element: <HomePage /> },
  { path: 'standard', element: <StandardPage /> },
  { path: 'services', element: <ServicesPage /> },
  { path: 'projects', element: <ProjectsPage /> },
  { path: 'projects/:slug', element: <ProjectPage /> },
  { path: 'blog', element: <BlogPage /> },
  { path: 'blog/:slug', element: <PostPage /> },
  { path: 'contact', element: <ContactPage /> },
  { path: '*', element: <NotFoundPage /> },
];

export const router = createBrowserRouter([
  { path: '/en', element: <Layout language="en" />, children: pages },
  { path: '/', element: <Layout language="ka" />, children: pages },
]);
