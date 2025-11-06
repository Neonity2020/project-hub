'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCard, { ProjectCardSkeleton } from '@/components/ProjectCard';
import ProjectForm from '@/components/ProjectForm';
import { Plus, Search, Filter, FolderCode, Download, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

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

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // 从 localStorage 加载项目
  useEffect(() => {
    const savedProjects = localStorage.getItem(STORAGE_KEY);
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (error) {
        console.error('Failed to load projects from localStorage:', error);
      }
    }
    // 模拟加载中
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  // 保存项目到 localStorage
  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
  };

  // 过滤项目
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // 创建新项目
  const handleCreateProject = (data: ProjectFormData) => {
    const newProject: Project = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updatedProjects = [...projects, newProject];
    saveProjects(updatedProjects);
    toast.success('Project created successfully!');
    setIsFormOpen(false);
    setEditingProject(null);
  };

  // 更新项目
  const handleEditProject = (data: ProjectFormData) => {
    if (editingProject) {
      const updatedProjects = projects.map((project) =>
        project.id === editingProject.id
          ? { ...data, id: editingProject.id, createdAt: editingProject.createdAt }
          : project
      );
      saveProjects(updatedProjects);
      toast.success('Project updated successfully!');
      setIsFormOpen(false);
      setEditingProject(null);
    }
  };

  // 编辑项目点击处理
  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // 导出JSON
  const handleExportProjects = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'projects.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('项目已导出为 JSON 文件！');
  };
  // 导入JSON
  const handleImportProjects = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const imported = JSON.parse(evt.target?.result as string);
        if (Array.isArray(imported) && imported.every(item => item.id && item.name)) {
          saveProjects(imported);
          toast.success('项目导入成功!');
        } else {
          throw new Error('JSON 格式不正确');
        }
      } catch (err) {
        toast.error('导入失败：JSON 格式错误');
      }
      // 清空 input 以便重复导入
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 操作区（增加导入导出） */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-800 mb-2">Projects</h1>
            <p className="text-slate-600">Manage your development projects and resources</p>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <button
              onClick={handleExportProjects}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg border border-slate-200 flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>导出</span>
            </button>
            <button
              onClick={()=>fileInputRef.current?.click()}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg border border-slate-200 flex items-center space-x-2"
            >
              <Upload className="h-4 w-4" />
              <span>导入</span>
            </button>
            <input
              ref={fileInputRef}
              onChange={handleImportProjects}
              type="file"
              className="hidden"
              accept="application/json"
            />
            <button
              onClick={() => {
                setEditingProject(null);
                setIsFormOpen(true);
              }}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="paused">Paused</option>
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                {...project}
                onEdit={() => handleEditClick(project)}
              />
            ))}
          </div>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderCode className="h-6 w-6" />
              </EmptyMedia>
              <EmptyTitle>
                {searchTerm || statusFilter !== 'all'
                  ? 'No projects found'
                  : 'No projects yet'}
              </EmptyTitle>
              <EmptyDescription>
                {searchTerm || statusFilter !== 'all'
                  ? 'Try adjusting your search or filter criteria.'
                  : "You haven't created any projects yet. Get started by creating your first project."}
              </EmptyDescription>
            </EmptyHeader>
            {(!searchTerm && statusFilter === 'all') && (
              <EmptyContent>
                <button
                  onClick={() => {
                    setEditingProject(null);
                    setIsFormOpen(true);
                  }}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Project</span>
                </button>
              </EmptyContent>
            )}
          </Empty>
        )}
      </main>

      {isFormOpen && (
        <ProjectForm
          onSubmit={editingProject ? handleEditProject : handleCreateProject}
          onClose={handleCloseForm}
          initialData={editingProject ? {
            name: editingProject.name,
            description: editingProject.description,
            githubUrl: editingProject.githubUrl,
            supabaseAccount: editingProject.supabaseAccount,
            youtubeUrl: editingProject.youtubeUrl,
            status: editingProject.status,
          } : undefined}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default Projects;