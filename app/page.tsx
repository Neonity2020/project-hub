import Header from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsCard from "@/components/StatsCard";
import ProjectCard from "@/components/ProjectCard";
import { FolderOpen, Github, Database, Play } from "lucide-react";

const mockProjects = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with React, Node.js, and Supabase backend.',
    githubUrl: 'https://github.com/example/ecommerce',
    supabaseAccount: 'ecommerce-prod',
    youtubeUrl: 'https://youtube.com/watch?v=example1',
    status: 'active' as const,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Task Management App',
    description: 'A collaborative task management application with real-time updates.',
    githubUrl: 'https://github.com/example/taskapp',
    supabaseAccount: 'taskapp-main',
    status: 'completed' as const,
    createdAt: '2024-02-01',
  },
  {
    id: '3',
    name: 'Blog CMS',
    description: 'Content management system for blogs with markdown support.',
    githubUrl: 'https://github.com/example/blogcms',
    youtubeUrl: 'https://youtube.com/watch?v=example3',
    status: 'paused' as const,
    createdAt: '2024-02-10',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">

      <main className="min-h-screen font-inter">
      <Header />
{/* Hero Section */}
<section className="bg-linear-to-r from-indigo-600 to-blue-500 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Manage Your Projects
                <span className="block text-indigo-200">All in One Place</span>
              </h1>
              <p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-3xl mx-auto">
                Streamline your development workflow by organizing GitHub repositories, 
                Supabase accounts, and YouTube tutorials in a unified platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/projects"
                  className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
                >
                  Get Started
                </a>
                <a
                  href="/tutorials"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
                >
                  View Tutorials
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Projects"
                value="12"
                icon={FolderOpen}
                trend={{ value: 20, isPositive: true }}
                color="indigo"
              />
              <StatsCard
                title="GitHub Repos"
                value="8"
                icon={Github}
                trend={{ value: 15, isPositive: true }}
                color="blue"
              />
              <StatsCard
                title="Supabase Accounts"
                value="5"
                icon={Database}
                color="green"
              />
              <StatsCard
                title="Tutorial Videos"
                value="18"
                icon={Play}
                trend={{ value: 25, isPositive: true }}
                color="yellow"
              />
            </div>
          </div>
        </section>

        {/* Recent Projects */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-zinc-800">Recent Projects</h2>
              <a
                href="/projects"
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View all projects →
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-zinc-800 mb-4">
                Everything You Need to Manage Projects
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Organize your development resources and track progress across multiple platforms.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Github className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-800 mb-2">GitHub Integration</h3>
                <p className="text-slate-600">
                  Link and organize your GitHub repositories with easy access to project code.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-800 mb-2">Supabase Management</h3>
                <p className="text-slate-600">
                  Track your Supabase accounts and database configurations for each project.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-800 mb-2">Tutorial Library</h3>
                <p className="text-slate-600">
                  Organize YouTube tutorials and learning resources for your projects.
                </p>
              </div>
            </div>
          </div>
        </section>
      <Footer />
      </main>
    </div>
  );
}
