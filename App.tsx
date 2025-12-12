
import React, { useState, useEffect } from 'react';
import { ViewState, UserRole, User, Post, JobListing, EventListing } from './types';
import { Feed } from './components/Feed';
import { Jobs } from './components/Jobs';
import { Events } from './components/Events';
import { AICoach } from './components/AICoach';
import { Analytics } from './components/Analytics';
import { AuthScreen } from './components/AuthScreen';
import { Profile } from './components/Profile';
import { Messaging } from './components/Messaging';
import { Network } from './components/Network';
import { AcademicCalendar } from './components/AcademicCalendar';
import { 
  LayoutDashboard, 
  Briefcase, 
  Calendar, 
  Sparkles, 
  BarChart2, 
  LogOut, 
  Menu, 
  X, 
  School,
  UserCircle,
  MessageSquare,
  Users
} from 'lucide-react';

// MOCK DATA INITIALIZATION
const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: {
      id: 'u1',
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@example.com',
      role: UserRole.GRADUATE,
      title: 'Senior Product Manager at TechCorp',
      avatar: 'https://picsum.photos/id/64/100/100',
      university: 'Tech University',
      graduationYear: 2020
    },
    content: "Excited to share that our team just launched the new AI analytics dashboard! For any undergrads interested in PM roles, focus on understanding the 'why' behind features, not just the 'how'. Happy to review portfolios this weekend!",
    timestamp: '2 hours ago',
    type: 'ACHIEVEMENT',
    likes: 45,
    likedBy: [],
    comments: 2,
    commentsList: [
      {
        id: 'c1',
        authorName: 'Alex Johnson',
        authorAvatar: 'https://picsum.photos/200/200?random=1',
        content: 'This is great advice! Would love to connect.',
        timestamp: '1 hour ago'
      },
      {
        id: 'c2',
        authorName: 'Michael Brown',
        authorAvatar: 'https://picsum.photos/200/200?random=2',
        content: 'Congratulations on the launch!',
        timestamp: '30 mins ago'
      }
    ],
    tags: ['ProductManagement', 'CareerAdvice', 'AI']
  },
  {
    id: '2',
    author: {
      id: 'u2',
      name: 'David Chen',
      email: 'david.chen@example.com',
      role: UserRole.GRADUATE,
      title: 'Backend Engineer at StartupX',
      avatar: 'https://picsum.photos/id/91/100/100',
      university: 'Tech University',
      graduationYear: 2022
    },
    content: "Unpopular opinion: You don't need to know 10 different frameworks. Master one, understand the design patterns, and you can pick up the rest easily. Focus on Data Structures and System Design for your upcoming interviews.",
    timestamp: '5 hours ago',
    type: 'ADVICE',
    likes: 128,
    likedBy: [],
    comments: 0,
    commentsList: [],
    tags: ['Engineering', 'Interviews', 'SystemDesign']
  }
];

const INITIAL_JOBS: JobListing[] = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechStart Inc.',
    location: 'Remote',
    type: 'INTERNSHIP',
    postedBy: {
      id: 'u3',
      name: 'Emily Zhang',
      email: 'emily.zhang@example.com',
      role: UserRole.GRADUATE,
      avatar: 'https://picsum.photos/id/65/100/100',
      title: 'CTO at TechStart'
    },
    description: 'Looking for a passionate React developer to help build our new customer portal.',
    postedDate: '2 days ago',
    skills: ['React', 'TypeScript', 'Tailwind'],
    link: 'https://example.com/apply'
  },
  {
    id: '2',
    title: 'Junior Cloud Engineer',
    company: 'CloudScale Solutions',
    location: 'San Francisco, CA',
    type: 'FULL_TIME',
    postedBy: {
      id: 'u4',
      name: 'James Wilson',
      email: 'james.wilson@example.com',
      role: UserRole.GRADUATE,
      avatar: 'https://picsum.photos/id/99/100/100',
      title: 'DevOps Lead'
    },
    description: 'Great opportunity for fresh grads interested in AWS and Kubernetes. Mentorship provided.',
    postedDate: '1 week ago',
    skills: ['AWS', 'Docker', 'Linux'],
    link: 'https://example.com/jobs/cloud'
  }
];

const INITIAL_EVENTS: EventListing[] = [
  {
    id: '1',
    title: 'Breaking into Big Tech: Alumni Panel',
    date: 'Oct 24, 2023',
    time: '6:00 PM EST',
    type: 'WEBINAR',
    organizer: {
      id: 'u5',
      name: 'Alumni Association',
      email: 'alumni@example.com',
      role: UserRole.GRADUATE,
      avatar: 'https://picsum.photos/id/1/100/100',
    },
    attendees: 142,
    image: 'https://picsum.photos/seed/tech/600/300',
    description: 'Join us for an exclusive panel discussion with alumni working at Google, Meta, and Amazon.'
  },
  {
    id: '2',
    title: 'Winter Hackathon 2023',
    date: 'Nov 12, 2023',
    time: '9:00 AM EST',
    type: 'HACKATHON',
    organizer: {
      id: 'u6',
      name: 'CS Department',
      email: 'cs.department@example.com',
      role: UserRole.GRADUATE,
      avatar: 'https://picsum.photos/id/2/100/100',
    },
    attendees: 85,
    image: 'https://picsum.photos/seed/code/600/300',
    description: 'A 24-hour hackathon focused on building solutions for social good. Prizes worth $5000.'
  }
];

// Helper hook for localStorage persistence
function usePersistentState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`Error saving localStorage key "${key}":`, error);
    }
  }, [key, state]);

  return [state, setState] as const;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.FEED);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global State for Data Persistence using custom hook
  const [posts, setPosts] = usePersistentState<Post[]>('ac_posts', INITIAL_POSTS);
  const [jobs, setJobs] = usePersistentState<JobListing[]>('ac_jobs', INITIAL_JOBS);
  const [events, setEvents] = usePersistentState<EventListing[]>('ac_events', INITIAL_EVENTS);

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView(ViewState.FEED);
  };

  // Auth Screen
  if (!currentUser) {
    return <AuthScreen onLogin={setCurrentUser} />;
  }

  const isStudent = currentUser.role === UserRole.UNDERGRADUATE;

  // Dashboard Layout
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
        currentView === view 
          ? isStudent ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className={`${isStudent ? 'bg-indigo-600' : 'bg-emerald-600'} text-white p-2 rounded-lg`}>
              <School className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">AlumniConnect</span>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 mb-2">Menu</div>
            <NavItem view={ViewState.FEED} icon={LayoutDashboard} label="Community Feed" />
            <NavItem view={ViewState.JOBS} icon={Briefcase} label="Jobs & Internships" />
            <NavItem view={ViewState.EVENTS} icon={Calendar} label="Events & Workshops" />
            <NavItem view={ViewState.AI_MENTOR} icon={Sparkles} label="AI Career Mentor" />
            <NavItem view={ViewState.PROFILE} icon={UserCircle} label="My Profile" />
            <NavItem view={ViewState.NETWORK} icon={Users} label="Network" />
            <NavItem view={ViewState.MESSAGES} icon={MessageSquare} label={isStudent ? "Mentors" : "Messages"} />
            {currentUser.role === UserRole.GRADUATE && (
              <NavItem view={ViewState.ANALYTICS} icon={BarChart2} label="Analytics" />
            )}
          </div>
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-100 bg-slate-50">
          <div className="flex items-center gap-3 mb-4">
            <img src={currentUser.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-slate-800 truncate">{currentUser.name}</h4>
              <p className="text-xs text-slate-500 truncate">{currentUser.title}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto">
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-40">
           <div className="flex items-center gap-2">
            <div className={`${isStudent ? 'bg-indigo-600' : 'bg-emerald-600'} text-white p-1.5 rounded`}>
              <School className="w-5 h-5" />
            </div>
            <span className="font-bold text-slate-800">AlumniConnect</span>
           </div>
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
             {mobileMenuOpen ? <X /> : <Menu />}
           </button>
        </div>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6">
             {/* Main View Area */}
             <div className="flex-1 min-w-0">
                {currentView === ViewState.FEED && <Feed posts={posts} setPosts={setPosts} currentUser={currentUser} />}
                {currentView === ViewState.JOBS && <Jobs jobs={jobs} setJobs={setJobs} currentUser={currentUser} />}
                {currentView === ViewState.EVENTS && <Events events={events} setEvents={setEvents} currentUser={currentUser} />}
                {currentView === ViewState.AI_MENTOR && (
                  <div className="max-w-3xl mx-auto">
                    <div className="mb-6 text-center">
                      <h1 className="text-2xl font-bold text-slate-800">AI Career Mentor</h1>
                      <p className="text-slate-500">Get instant advice on your career path, resume, and more.</p>
                    </div>
                    <AICoach />
                  </div>
                )}
                {currentView === ViewState.ANALYTICS && currentUser.role === UserRole.GRADUATE && <Analytics />}
                {currentView === ViewState.PROFILE && (
                  <Profile 
                    user={currentUser} 
                    onUpdateUser={setCurrentUser} 
                    onNavigate={setCurrentView} 
                  />
                )}
                {currentView === ViewState.NETWORK && (
                   <Network currentUser={currentUser} onNavigate={setCurrentView} />
                )}
                {currentView === ViewState.MESSAGES && <Messaging currentUser={currentUser} />}
             </div>

             {/* Right Sidebar Widgets - Only show on Feed for now, or if viewing Feed as a student */}
             {currentView === ViewState.FEED && (
               <div className="hidden lg:block w-80 space-y-6 shrink-0">
                  {/* Academic Calendar Widget for Students */}
                  {isStudent && <AcademicCalendar />}

                  {/* Shared Widget: Trending Topics - ONLY FOR STUDENTS */}
                  {isStudent && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                       <h3 className="font-bold text-slate-800 mb-4">Trending Topics</h3>
                       <div className="flex flex-wrap gap-2">
                         {['#AI', '#Internships', '#ResumeTips', '#Hackathon', '#WebDev'].map(tag => (
                           <span key={tag} className="text-xs font-medium bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full hover:bg-slate-200 cursor-pointer transition-colors">
                             {tag}
                           </span>
                         ))}
                       </div>
                    </div>
                  )}

                  {/* Alumni Specific Widget: Network Stats (Mock) */}
                  {!isStudent && (
                    <div className="bg-emerald-600 rounded-xl shadow-sm p-5 text-white">
                       <h3 className="font-bold mb-1">Your Impact</h3>
                       <p className="text-emerald-100 text-xs mb-4">This month's contributions</p>
                       <div className="grid grid-cols-2 gap-4 text-center">
                          <div className="bg-white/10 rounded-lg p-2">
                             <div className="text-2xl font-bold">12</div>
                             <div className="text-xs text-emerald-100">Profile Views</div>
                          </div>
                          <div className="bg-white/10 rounded-lg p-2">
                             <div className="text-2xl font-bold">3</div>
                             <div className="text-xs text-emerald-100">Mentorships</div>
                          </div>
                       </div>
                    </div>
                  )}
               </div>
             )}
          </div>
        </div>
      </main>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
