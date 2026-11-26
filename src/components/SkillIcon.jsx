import React from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiHtml5,
  SiTailwindcss,
  SiGit,
  SiRedux,
  SiFlutter,
  SiNestjs,
  SiGithub,
  SiPostman,
  SiPython,
  SiDjango,
  SiFastapi,
  SiDocker,
  SiKubernetes,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiSupabase,
  SiVuedotjs,
  SiAngular,
  SiTypescript,
  SiJavascript,
  SiGooglecloud,
  SiVercel,
  SiGraphql,
  SiPhp,
  SiLaravel,
  SiSpringboot,
  SiLinux,
  SiNginx,
  SiFigma,
  SiSvelte,
  SiSass,
  SiJquery,
  SiSwift,
  SiKotlin,
  SiAndroid,
  SiDotnet,
  SiSqlite,
  SiPrisma,
  SiNetlify,
  SiCloudflare,
  SiGitlab,
  SiJira,
  SiSwagger,
  SiSocketdotio,
} from 'react-icons/si';
import { TbBrandVscode, TbApi } from 'react-icons/tb';

export default function SkillIcon({
  iconType,
  name = '',
  color = '#3b82f6',
  badgeText,
  badgeBg,
  badgeColor,
  size = 'md', // 'sm' | 'md' | 'lg'
}) {
  const normalized = (iconType || name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const dimensions =
    size === 'sm'
      ? { box: 'w-8 h-8 rounded-lg', icon: 'w-4 h-4', text: 'text-xs' }
      : size === 'lg'
      ? { box: 'w-12 h-12 rounded-2xl', icon: 'w-7 h-7', text: 'text-base' }
      : { box: 'w-10 h-10 rounded-xl', icon: 'w-5 h-5', text: 'text-sm' };

  // 1. Text Badge (e.g. JS, TS, B)
  if (badgeText || normalized === 'javascript' || normalized === 'js' || normalized === 'typescript' || normalized === 'ts') {
    const text = badgeText || (normalized.includes('type') || normalized === 'ts' ? 'TS' : 'JS');
    const bg = badgeBg || (text === 'TS' ? '#3178C6' : '#F7DF1E');
    const fg = badgeColor || (text === 'TS' ? '#FFFFFF' : '#000000');
    return (
      <div
        className={`${dimensions.box} flex items-center justify-center font-black ${dimensions.text} shadow-2xs shrink-0 select-none tracking-tighter`}
        style={{ backgroundColor: bg, color: fg }}
      >
        {text}
      </div>
    );
  }

  // 2. Icon Mapper
  const getIconComponent = () => {
    switch (normalized) {
      case 'react':
      case 'reactnative':
        return <SiReact className={dimensions.icon} style={{ color: color || '#00D8FF' }} />;
      case 'nextjs':
      case 'next':
        return <SiNextdotjs className={dimensions.icon} style={{ color: color || '#000000' }} />;
      case 'nodejs':
      case 'node':
        return <SiNodedotjs className={dimensions.icon} style={{ color: color || '#339933' }} />;
      case 'express':
      case 'expressjs':
        return <SiExpress className={dimensions.icon} style={{ color: color || '#000000' }} />;
      case 'mongodb':
      case 'mongo':
        return <SiMongodb className={dimensions.icon} style={{ color: color || '#47A248' }} />;
      case 'html5':
      case 'html':
        return <SiHtml5 className={dimensions.icon} style={{ color: color || '#E34F26' }} />;
      case 'css3':
      case 'css':
        return (
          <svg className={dimensions.icon} viewBox="0 0 24 24" fill="#1572B6">
            <path d="M1.5 0h21l-1.9 21.5L12 24l-8.6-2.5L1.5 0zm17.9 4.3H4.6l.4 4.5h13.9l-.5 5.5-6.4 1.8-6.4-1.8-.3-3.6h-3l.5 6.4 9.2 2.5 9.2-2.5 1.2-12.8z" />
          </svg>
        );
      case 'tailwindcss':
      case 'tailwind':
        return <SiTailwindcss className={dimensions.icon} style={{ color: color || '#06B6D4' }} />;
      case 'redux':
        return <SiRedux className={dimensions.icon} style={{ color: color || '#764ABC' }} />;
      case 'flutter':
        return <SiFlutter className={dimensions.icon} style={{ color: color || '#02569B' }} />;
      case 'nestjs':
        return <SiNestjs className={dimensions.icon} style={{ color: color || '#E0234E' }} />;
      case 'git':
        return <SiGit className={dimensions.icon} style={{ color: color || '#F05032' }} />;
      case 'github':
        return <SiGithub className={dimensions.icon} style={{ color: color || '#181717' }} />;
      case 'postman':
        return <SiPostman className={dimensions.icon} style={{ color: color || '#FF6C37' }} />;
      case 'vscode':
        return <TbBrandVscode className={dimensions.icon} style={{ color: color || '#007ACC' }} />;
      case 'restapi':
      case 'restapis':
      case 'api':
        return <TbApi className={dimensions.icon} style={{ color: color || '#0284C7' }} />;
      case 'python':
        return <SiPython className={dimensions.icon} style={{ color: color || '#3776AB' }} />;
      case 'django':
        return <SiDjango className={dimensions.icon} style={{ color: color || '#092E20' }} />;
      case 'fastapi':
        return <SiFastapi className={dimensions.icon} style={{ color: color || '#009688' }} />;
      case 'docker':
        return <SiDocker className={dimensions.icon} style={{ color: color || '#2496ED' }} />;
      case 'kubernetes':
        return <SiKubernetes className={dimensions.icon} style={{ color: color || '#326CE5' }} />;
      case 'postgresql':
      case 'postgres':
        return <SiPostgresql className={dimensions.icon} style={{ color: color || '#4169E1' }} />;
      case 'mysql':
        return <SiMysql className={dimensions.icon} style={{ color: color || '#4479A1' }} />;
      case 'redis':
        return <SiRedis className={dimensions.icon} style={{ color: color || '#DC382D' }} />;
      case 'firebase':
        return <SiFirebase className={dimensions.icon} style={{ color: color || '#FFCA28' }} />;
      case 'supabase':
        return <SiSupabase className={dimensions.icon} style={{ color: color || '#3ECF8E' }} />;
      case 'vue':
      case 'vuejs':
        return <SiVuedotjs className={dimensions.icon} style={{ color: color || '#4FC08D' }} />;
      case 'angular':
        return <SiAngular className={dimensions.icon} style={{ color: color || '#DD0031' }} />;
      case 'aws':
        return (
          <svg className={dimensions.icon} viewBox="0 0 24 24" fill="#FF9900">
            <path d="M18.8 17.5c-2.4 1.8-5.9 2.7-8.9 2.7-4.2 0-8-1.5-10.9-4.1-.2-.2 0-.5.3-.3 3.1 1.8 7 2.9 10.9 2.9 2.7 0 5.7-.7 8.4-2.1.4-.3.7.2.2.9zm1.2-1.7c-.3-.4-2-.2-3-.1-.3 0-.4-.2-.1-.4 1.7-1.2 4.4-.9 4.7-.5.3.4-.1 3.1-1.7 4.5-.2.2-.4.1-.3-.1.4-.9.7-2.6.4-3.4zm-9.3-5.2c0-1.8-.8-2.9-2.5-2.9-1.3 0-2.3.8-2.6 1.9h-.1c0-.6 0-1.2-.1-1.6h-1.6c.1.6.1 1.4.1 2.4v3.5c0 1.2-.1 2.3-.2 3.1h1.8c0-.4.1-.9.1-1.3h.1c.5 1 1.6 1.6 2.8 1.6 2.2 0 3.7-1.8 3.7-4.5v-2.2zm-1.8 2.2c0 1.8-.7 2.8-1.9 2.8-.7 0-1.3-.4-1.6-1.1v-3.4c.3-.7.9-1.1 1.7-1.1 1.2 0 1.8 1.1 1.8 2.8zm6.5-4.4h-1.9l-1.9 7.4h1.8l.5-2.1h2.2l.5 2.1h1.8l-3-7.4zm-1.1 3.8l.7-3.1h.1l.7 3.1h-1.5z" />
          </svg>
        );
      case 'googlecloud':
      case 'gcp':
        return <SiGooglecloud className={dimensions.icon} style={{ color: color || '#4285F4' }} />;
      case 'vercel':
        return <SiVercel className={dimensions.icon} style={{ color: color || '#000000' }} />;
      case 'netlify':
        return <SiNetlify className={dimensions.icon} style={{ color: color || '#00C7B7' }} />;
      case 'graphql':
        return <SiGraphql className={dimensions.icon} style={{ color: color || '#E10098' }} />;
      case 'php':
        return <SiPhp className={dimensions.icon} style={{ color: color || '#777BB4' }} />;
      case 'laravel':
        return <SiLaravel className={dimensions.icon} style={{ color: color || '#FF2D20' }} />;
      case 'springboot':
        return <SiSpringboot className={dimensions.icon} style={{ color: color || '#6DB33F' }} />;
      case 'linux':
        return <SiLinux className={dimensions.icon} style={{ color: color || '#FCC624' }} />;
      case 'nginx':
        return <SiNginx className={dimensions.icon} style={{ color: color || '#009639' }} />;
      case 'cloudflare':
        return <SiCloudflare className={dimensions.icon} style={{ color: color || '#F38020' }} />;
      case 'figma':
        return <SiFigma className={dimensions.icon} style={{ color: color || '#F24E1E' }} />;
      case 'svelte':
        return <SiSvelte className={dimensions.icon} style={{ color: color || '#FF3E00' }} />;
      case 'sass':
        return <SiSass className={dimensions.icon} style={{ color: color || '#CC6699' }} />;
      case 'jquery':
        return <SiJquery className={dimensions.icon} style={{ color: color || '#0769AD' }} />;
      case 'swift':
        return <SiSwift className={dimensions.icon} style={{ color: color || '#F05138' }} />;
      case 'kotlin':
        return <SiKotlin className={dimensions.icon} style={{ color: color || '#7F52FF' }} />;
      case 'android':
        return <SiAndroid className={dimensions.icon} style={{ color: color || '#3DDC84' }} />;
      case 'dotnet':
        return <SiDotnet className={dimensions.icon} style={{ color: color || '#512BD4' }} />;
      case 'sqlite':
        return <SiSqlite className={dimensions.icon} style={{ color: color || '#003B57' }} />;
      case 'prisma':
        return <SiPrisma className={dimensions.icon} style={{ color: color || '#2D3748' }} />;
      case 'gitlab':
        return <SiGitlab className={dimensions.icon} style={{ color: color || '#FC6D26' }} />;
      case 'jira':
        return <SiJira className={dimensions.icon} style={{ color: color || '#0052CC' }} />;
      case 'swagger':
        return <SiSwagger className={dimensions.icon} style={{ color: color || '#85EA2D' }} />;
      case 'socketio':
        return <SiSocketdotio className={dimensions.icon} style={{ color: color || '#010101' }} />;
      default:
        return (
          <span className={`font-bold ${dimensions.text} text-slate-700`}>
            {name.slice(0, 2).toUpperCase() || 'SK'}
          </span>
        );
    }
  };

  return (
    <div
      className={`${dimensions.box} bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 shadow-2xs`}
    >
      {getIconComponent()}
    </div>
  );
}
