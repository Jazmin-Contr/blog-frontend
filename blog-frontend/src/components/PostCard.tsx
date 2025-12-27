import { Link } from 'react-router-dom';
import { Calendar, User, Tag, ArrowRight } from 'lucide-react';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Tecnología': 'bg-blue-100 text-blue-800',
      'Noticias': 'bg-green-100 text-green-800',
      'Tutoriales': 'bg-purple-100 text-purple-800',
      'Entretenimiento': 'bg-pink-100 text-pink-800',
      'default': 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.default;
  };

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Header con gradiente */}
      <div className="h-3 bg-gradient-to-r from-primary-500 to-primary-700" />

      <div className="p-6">
        {/* Categoría */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
            <Tag size={12} className="mr-1" />
            {post.category}
          </span>
          <span className="text-xs text-gray-400">
            {post.daysSincePublished === 0
              ? 'Hoy'
              : post.daysSincePublished === 1
              ? 'Ayer'
              : `Hace ${post.daysSincePublished} días`}
          </span>
        </div>

        {/* Título */}
        <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h2>

        {/* Contenido */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.content.length > 150
            ? `${post.content.substring(0, 150)}...`
            : post.content}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <User size={14} />
              <span>{post.authorName}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{formatDate(post.publishDate)}</span>
            </div>
          </div>

          <Link
            to={`/post/${post.id}`}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 font-medium text-sm group-hover:translate-x-1 transition-transform"
          >
            <span>Leer más</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
