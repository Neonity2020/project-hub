'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Github, Database, Play, ExternalLink } from 'lucide-react';
import LogsEditor from '@/components/LogsEditor';

type ProjectFormData = {
  name: string;
  description: string;
  githubUrl?: string;
  supabaseAccount?: string;
  youtubeUrl?: string;
  status: 'active' | 'completed' | 'paused';
};

type Project = ProjectFormData & {
  id: string;
  createdAt: string;
};

const STORAGE_KEY = 'projects';

const statusStyles: Record<Project['status'], string> = {
  active: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800',
  paused: 'bg-yellow-100 text-yellow-800',
};

export default function ProjectDetailClient() {
  const params = useParams();
  const router = useRouter();
  const projectId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string | undefined);

  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw && projectId) {
        const list: Project[] = JSON.parse(raw);
        const found = list.find((p) => p.id === projectId) || null;
        setProject(found);
      }
    } catch (e) {
      // ignore parse errors
    }
    return () => clearTimeout(timer);
  }, [projectId]);

  const goBack = () => router.push('/projects');

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3 mb-6" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>

        {/* 项目日志（加载中占位） */}
        <section>
          <h2 className="text-lg font-semibold text-zinc-800 mb-3">项目日志</h2>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
            <Skeleton className="h-5 w-32 mb-3" />
            <Skeleton className="h-10 w-full mb-2" />
            <Skeleton className="h-10 w-full mb-2" />
            <Skeleton className="h-40 w-full" />
          </div>
        </section>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-12 text-center">
        <p className="text-lg font-semibold text-zinc-800 mb-2">未找到项目</p>
        <p className="text-slate-600 mb-6">该项目不存在或已被删除。</p>
        <button
          onClick={goBack}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> 返回列表
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={goBack}
        className="mb-6 inline-flex items-center gap-2 text-slate-600 hover:text-indigo-600"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>返回 Projects</span>
      </button>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-2xl font-bold text-zinc-800">{project.name}</h1>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[project.status]}`}>
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
          </div>

          <p className="text-slate-700 leading-7 mb-6">{project.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <Github className="h-5 w-5" />
                <span>GitHub Repository</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.youtubeUrl && (
              <a
                href={project.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <Play className="h-5 w-5" />
                <span>Tutorial Video</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.supabaseAccount && (
              <div className="flex items-center gap-2 text-slate-700">
                <Database className="h-5 w-5 text-slate-500" />
                <span>Supabase: {project.supabaseAccount}</span>
              </div>
            )}
          </div>

          <div className="text-sm text-slate-500">
            创建时间：{new Date(project.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* 项目日志 */}
        <section>
          <h2 className="text-lg font-semibold text-zinc-800 mb-3">项目日志</h2>
          <p className="text-slate-600 mb-3 text-sm">所见即所得编辑，支持 Markdown 导入/导出与保存到本地。</p>
          <LogsEditor storageKey={`projectLogs:${project.id}`} />
        </section>
      </div>
    </div>
  );
}


