import { useState, useEffect } from 'react';
import { getProfile, getDocuments } from '../api/axios';
import Card from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  Building,
  GraduationCap,
  Calendar,
  Github,
  Linkedin,
  Globe,
  Upload,
  Award,
  Code,
  MapPin,
  Quote,
} from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [docCount, setDocCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getDocuments()])
      .then(([profRes, docsRes]) => {
        setProfile(profRes.data.data);
        setDocCount(docsRes.data.data.length);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) return <div className="text-center py-16 text-gray-500">Failed to load profile.</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Profile header */}
      <div className="glass-card p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5" />
        <div className="relative z-10">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto shadow-xl shadow-primary-500/25 mb-4">
            <span className="text-4xl font-bold text-white">
              {(profile.name || 'G').charAt(0).toUpperCase()}
            </span>
          </div>
          <h1 className="text-2xl font-bold">{profile.name}</h1>
          <p className="text-gray-400 text-sm">{profile.email}</p>
          {profile.bio && (
            <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-400 max-w-md mx-auto">
              <Quote size={12} className="text-primary-400 flex-shrink-0" />
              <span className="italic">{profile.bio}</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <Card className="p-6">
          <h2 className="font-semibold mb-5 flex items-center gap-2">
            <User size={16} className="text-primary-400" />
            Personal Information
          </h2>
          <div className="space-y-3.5">
            <InfoRow icon={Mail} label="Email" value={profile.email} />
            <InfoRow icon={Building} label="University" value={profile.university} />
            <InfoRow icon={GraduationCap} label="Course" value={profile.course} />
            <InfoRow icon={Calendar} label="Year" value={profile.year} />
            <InfoRow icon={Upload} label="Total Uploads" value={`${profile.totalUploads || docCount} documents`} />
          </div>
        </Card>

        {/* Skills */}
        <Card className="p-6">
          <h2 className="font-semibold mb-5 flex items-center gap-2">
            <Code size={16} className="text-primary-400" />
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {(profile.skills || []).map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-[13px] rounded-xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 text-primary-300 font-medium"
              >
                {skill}
              </span>
            ))}
            {(profile.skills || []).length === 0 && (
              <p className="text-sm text-gray-500">No skills listed yet.</p>
            )}
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-6">
          <h2 className="font-semibold mb-5 flex items-center gap-2">
            <Award size={16} className="text-amber-400" />
            Achievements
          </h2>
          {(profile.achievements || []).length > 0 ? (
            <ul className="space-y-2.5">
              {profile.achievements.map((ach, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50 mt-1.5 flex-shrink-0" />
                  {ach}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No achievements listed yet.</p>
          )}
        </Card>

        {/* Social & Connect */}
        <Card className="p-6">
          <h2 className="font-semibold mb-5 flex items-center gap-2">
            <Globe size={16} className="text-primary-400" />
            Connect
          </h2>
          <div className="space-y-3.5">
            {profile.socialLinks?.github && (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors group"
              >
                <Github size={16} className="text-gray-500 group-hover:text-primary-400 transition-colors" />
                GitHub
                <span className="ml-auto text-xs text-gray-600 group-hover:text-primary-400">↗</span>
              </a>
            )}
            {profile.socialLinks?.linkedin && (
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors group"
              >
                <Linkedin size={16} className="text-gray-500 group-hover:text-primary-400 transition-colors" />
                LinkedIn
                <span className="ml-auto text-xs text-gray-600 group-hover:text-primary-400">↗</span>
              </a>
            )}
            {profile.socialLinks?.portfolio && (
              <a
                href={profile.socialLinks.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors group"
              >
                <Globe size={16} className="text-gray-500 group-hover:text-primary-400 transition-colors" />
                Portfolio
                <span className="ml-auto text-xs text-gray-600 group-hover:text-primary-400">↗</span>
              </a>
            )}
            {(!profile.socialLinks?.github && !profile.socialLinks?.linkedin && !profile.socialLinks?.portfolio) && (
              <p className="text-sm text-gray-500">No social links added yet.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <Icon size={15} className="text-gray-500 flex-shrink-0" />
      <span className="text-gray-400 min-w-[100px]">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}
