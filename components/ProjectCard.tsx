import { Github, Database, Play, ExternalLink, Edit } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  githubUrl?: string;
  supabaseAccount?: string;
  youtubeUrl?: string;
  status: 'active' | 'completed' | 'paused';
  createdAt: string;
  onEdit?: (project: Omit<ProjectCardProps, 'onEdit' | 'createdAt'>) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  name,
  description,
  githubUrl,
  supabaseAccount,
  youtubeUrl,
  status,
  createdAt,
  onEdit,
}) => {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    paused: 'bg-yellow-100 text-yellow-800',
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit({
        id,
        name,
        description,
        githubUrl,
        supabaseAccount,
        youtubeUrl,
        status,
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <Link
          href={`/projects/${id}`}
          className="text-lg font-semibold text-zinc-800 hover:text-indigo-600 transition-colors"
        >
          {name}
        </Link>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          {onEdit && (
            <button
              onClick={handleEdit}
              className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
              title="Edit project"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      
      <p className="text-slate-600 mb-4 line-clamp-2">{description}</p>
      
      <div className="space-y-2 mb-4">
        {githubUrl && (
          <div className="flex items-center space-x-2">
            <Github className="h-4 w-4 text-slate-400" />
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-600 flex items-center space-x-1"
            >
              <span>GitHub Repository</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
        
        {supabaseAccount && (
          <div className="flex items-center space-x-2">
            <Database className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-slate-600">Supabase: {supabaseAccount}</span>
          </div>
        )}
        
        {youtubeUrl && (
          <div className="flex items-center space-x-2">
            <Play className="h-4 w-4 text-slate-400" />
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-600 flex items-center space-x-1"
            >
              <span>Tutorial Video</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>
      
      <div className="text-xs text-slate-400">
        Created: {new Date(createdAt).toLocaleDateString()}
      </div>
    </div>
  );
};

export const ProjectCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
    <div className="flex items-start justify-between mb-4">
      <Skeleton className="h-5 w-32 rounded" />
      <div className="flex items-center space-x-2">
        <Skeleton className="h-6 w-14 rounded-full" />
        <Skeleton className="h-7 w-7 rounded-md" />
      </div>
    </div>
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-3/4 mb-4" />
    <div className="space-y-2 mb-4">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
    </div>
    <Skeleton className="h-3 w-28" />
  </div>
);

export default ProjectCard;