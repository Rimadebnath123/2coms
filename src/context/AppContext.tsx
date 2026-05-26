import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Employee,
  UpcomingEvent,
  Recognition,
  ForumThread,
  Announcement,
  HandbookCategory,
  FAQItem,
  Album,
} from '../data/mockData';
import {
  initialEmployees,
  initialRecognitions,
  initialForumThreads,
  upcomingEvents,
  initialAnnouncements,
  handbookCategories,
  faqItems,
  albums,
} from '../data/mockData';

interface NotificationItem {
  id: string;
  text: string;
  type: 'announcement' | 'recognition' | 'system' | 'event';
  read: boolean;
  time: string;
}

interface AppContextProps {
  currentUser: Employee;
  updateCurrentUser: (updated: Partial<Employee>) => void;
  employees: Employee[];
  recognitions: Recognition[];
  addRecognition: (receiverId: string, type: string, message: string) => void;
  likeRecognition: (id: string) => void;
  addCommentToRecognition: (recognitionId: string, commentText: string) => void;
  reactToRecognition: (recognitionId: string, emoji: string) => void;
  forumThreads: ForumThread[];
  addForumThread: (title: string, category: string, bodyText: string) => void;
  addReplyToForumThread: (threadId: string, replyText: string) => void;
  events: UpcomingEvent[];
  rsvpToEvent: (id: string) => void;
  notifications: NotificationItem[];
  dismissNotification: (id: string) => void;
  clearAllNotifications: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;

  // Auth additions
  isAuthenticated: boolean;
  currentUserRole: 'admin' | 'employee';
  viewMode: 'admin' | 'employee';
  login: (email: string, role: 'admin' | 'employee') => boolean;
  logout: () => void;
  registerUser: (name: string, email: string, department: string, role: string) => void;
  setViewMode: (mode: 'admin' | 'employee') => void;

  // Reactive lists
  announcements: Announcement[];
  faqItems: FAQItem[];
  handbookCategories: HandbookCategory[];
  albums: Album[];

  // Admin modifier additions
  addAnnouncement: (title: string, summary: string, content: string, category: 'HR' | 'Townhall' | 'Workshop' | 'General', isImportant: boolean) => void;
  deleteAnnouncement: (id: string) => void;
  addEmployee: (employee: Omit<Employee, 'id' | 'participationScore' | 'badges' | 'initials'>) => void;
  editEmployee: (id: string, updated: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  deleteRecognition: (id: string) => void;
  deleteForumThread: (id: string) => void;
  deleteForumReply: (threadId: string, replyId: string) => void;
  addFAQ: (question: string, answer: string, category: string) => void;
  deleteFAQ: (id: string) => void;
  addAlbum: (title: string, coverImage: string, photos: string[]) => void;
  addPolicy: (categoryId: string, fileName: string, fileSize: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme & Layout state
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Core Entity States
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [currentUser, setCurrentUser] = useState<Employee>(initialEmployees[0]); // default to Jamie Doe
  const [recognitions, setRecognitions] = useState<Recognition[]>(initialRecognitions);
  const [forumThreads, setForumThreads] = useState<ForumThread[]>(initialForumThreads);
  const [events, setEvents] = useState<UpcomingEvent[]>(upcomingEvents);

  // Authentication & Role State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUserRole, setCurrentUserRole] = useState<'admin' | 'employee'>('employee');
  const [viewMode, setViewModeState] = useState<'admin' | 'employee'>('employee');

  // Dynamic Content Databases
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [faqItemsState, setFaqItemsState] = useState<FAQItem[]>(faqItems);
  const [handbookCategoriesState, setHandbookCategoriesState] = useState<HandbookCategory[]>(handbookCategories);
  const [albumsState, setAlbumsState] = useState<Album[]>(albums);

  // Live Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      text: 'New Health Benefits enrollment ends next Friday. Action required.',
      type: 'announcement',
      read: false,
      time: '10m ago',
    },
    {
      id: 'notif-2',
      text: 'Sarah Miller appreciated you for "Outstanding Collaboration". Check it out!',
      type: 'recognition',
      read: false,
      time: '2h ago',
    },
    {
      id: 'notif-3',
      text: 'Reminder: L&D GenAI Workshop starts tomorrow at 1:00 PM.',
      type: 'event',
      read: false,
      time: '5h ago',
    },
  ]);

  // Sync theme class in document on initial load
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, []); // Only run on mount to catch up, let toggleTheme handle updates

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      const root = window.document.documentElement;
      if (newTheme === 'dark') {
        root.classList.remove('light');
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
      }
      return newTheme;
    });
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const updateCurrentUser = (updated: Partial<Employee>) => {
    setCurrentUser((prev) => {
      const newUser = { ...prev, ...updated };
      // Also update in list
      setEmployees((list) =>
        list.map((emp) => (emp.id === prev.id ? newUser : emp))
      );
      return newUser;
    });
  };

  // Auth Operations
  const login = (email: string, role: 'admin' | 'employee'): boolean => {
    const found = employees.find((emp) => emp.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      setCurrentUser(found);
      setIsAuthenticated(true);
      
      // Determine if they are admin. Sarah Jenkins and Rohan Verma are preseeded admins.
      const isAdminUser = found.id === 'emp-sarah' || found.id === 'emp-rohan' || role === 'admin';
      const assignedRole = isAdminUser ? 'admin' : 'employee';
      
      setCurrentUserRole(assignedRole);
      setViewModeState(assignedRole);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(initialEmployees[0]); // Reset to default placeholder
    setCurrentUserRole('employee');
    setViewModeState('employee');
  };

  const registerUser = (name: string, email: string, department: string, roleName: string) => {
    const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      name,
      role: roleName,
      department,
      avatar: '',
      initials,
      email,
      phone: '+1 (555) 012-3456',
      location: 'San Francisco, CA',
      skills: ['Teamwork', 'Communication'],
      bio: 'New member of the organization.',
      participationScore: 10,
      badges: ['New Joiner'],
    };

    setEmployees((prev) => [...prev, newEmp]);
    setCurrentUser(newEmp);
    setIsAuthenticated(true);
    setCurrentUserRole('employee');
    setViewModeState('employee');
  };

  const setViewMode = (mode: 'admin' | 'employee') => {
    if (currentUserRole === 'admin') {
      setViewModeState(mode);
    }
  };

  // Admin Modifier Actions
  const addAnnouncement = (
    title: string,
    summary: string,
    content: string,
    category: 'HR' | 'Townhall' | 'Workshop' | 'General',
    isImportant: boolean
  ) => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      summary,
      content,
      category,
      isImportant,
      date: new Date().toISOString().split('T')[0],
    };
    setAnnouncements((prev) => [newAnn, ...prev]);

    // Send global notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      text: `Important: New announcement "${title}" has been posted.`,
      type: 'announcement',
      read: false,
      time: 'Just now',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((ann) => ann.id !== id));
  };

  const addEmployee = (empData: Omit<Employee, 'id' | 'participationScore' | 'badges' | 'initials'>) => {
    const initials = empData.name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);
    const newEmp: Employee = {
      ...empData,
      id: `emp-${Date.now()}`,
      participationScore: 15,
      badges: ['New Joiner'],
      initials,
      avatar: empData.avatar || '',
    };
    setEmployees((prev) => [...prev, newEmp]);
  };

  const editEmployee = (id: string, updatedFields: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updatedFields } : emp))
    );
    if (currentUser.id === id) {
      setCurrentUser((prev) => ({ ...prev, ...updatedFields }));
    }
  };

  const deleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    if (currentUser.id === id) {
      logout();
    }
  };

  const deleteRecognition = (id: string) => {
    setRecognitions((prev) => prev.filter((rec) => rec.id !== id));
  };

  const deleteForumThread = (id: string) => {
    setForumThreads((prev) => prev.filter((thr) => thr.id !== id));
  };

  const deleteForumReply = (threadId: string, replyId: string) => {
    setForumThreads((prev) =>
      prev.map((thr) => {
        if (thr.id === threadId) {
          return {
            ...thr,
            repliesCount: Math.max(0, thr.repliesCount - 1),
            replies: thr.replies.filter((rep) => rep.id !== replyId),
          };
        }
        return thr;
      })
    );
  };

  const addFAQ = (question: string, answer: string, category: string) => {
    const newFaq: FAQItem = {
      id: `faq-${Date.now()}`,
      question,
      answer,
      category,
    };
    setFaqItemsState((prev) => [...prev, newFaq]);
  };

  const deleteFAQ = (id: string) => {
    setFaqItemsState((prev) => prev.filter((faq) => faq.id !== id));
  };

  const addAlbum = (title: string, coverImage: string, photos: string[]) => {
    const newAlb: Album = {
      id: `alb-${Date.now()}`,
      title,
      photoCount: photos.length,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      coverImage: coverImage || 'https://images.unsplash.com/photo-1511578314322-379afb476865',
      photos: photos.length > 0 ? photos : ['https://images.unsplash.com/photo-1511578314322-379afb476865'],
    };
    setAlbumsState((prev) => [newAlb, ...prev]);
  };

  const addPolicy = (categoryId: string, fileName: string, fileSize: string) => {
    setHandbookCategoriesState((prev) =>
      prev.map((cat) => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            fileCount: cat.fileCount + 1,
            files: [...cat.files, { name: fileName, size: fileSize || '1.2 MB', type: 'pdf' }],
          };
        }
        return cat;
      })
    );
  };

  // Standard interactions
  const addRecognition = (receiverId: string, type: string, message: string) => {
    const newRec: Recognition = {
      id: `rec-${Date.now()}`,
      senderId: currentUser.id,
      receiverId,
      type,
      message,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      userLiked: false,
      comments: [],
      reactions: [
        { emoji: '🚀', count: 0 },
        { emoji: '❤️', count: 0 },
        { emoji: '👏', count: 0 },
        { emoji: '🙌', count: 0 },
      ],
    };

    setRecognitions((prev) => [newRec, ...prev]);

    setEmployees((list) =>
      list.map((emp) => {
        if (emp.id === receiverId) {
          return { ...emp, participationScore: emp.participationScore + 10 };
        }
        if (emp.id === currentUser.id) {
          return { ...emp, participationScore: emp.participationScore + 5 };
        }
        return emp;
      })
    );

    if (receiverId !== currentUser.id) {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        text: `${currentUser.name} recognized you for "${type}"!`,
        type: 'recognition',
        read: false,
        time: 'Just now',
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  const likeRecognition = (id: string) => {
    setRecognitions((prev) =>
      prev.map((rec) => {
        if (rec.id === id) {
          const newLiked = !rec.userLiked;
          return {
            ...rec,
            userLiked: newLiked,
            likes: newLiked ? rec.likes + 1 : rec.likes - 1,
          };
        }
        return rec;
      })
    );
  };

  const addCommentToRecognition = (recognitionId: string, commentText: string) => {
    const newComment = {
      id: `comment-${Date.now()}`,
      authorId: currentUser.id,
      text: commentText,
      date: new Date().toISOString().split('T')[0],
    };

    setRecognitions((prev) =>
      prev.map((rec) => {
        if (rec.id === recognitionId) {
          return { ...rec, comments: [...rec.comments, newComment] };
        }
        return rec;
      })
    );

    updateCurrentUser({ participationScore: currentUser.participationScore + 2 });
  };

  const reactToRecognition = (recognitionId: string, emoji: string) => {
    setRecognitions((prev) =>
      prev.map((rec) => {
        if (rec.id === recognitionId) {
          const reactions = rec.reactions.map((r) => {
            if (r.emoji === emoji) {
              const wasReacted = r.userReacted;
              return {
                ...r,
                userReacted: !wasReacted,
                count: wasReacted ? Math.max(0, r.count - 1) : r.count + 1,
              };
            }
            return r;
          });
          if (!reactions.some((r) => r.emoji === emoji)) {
            reactions.push({ emoji, count: 1, userReacted: true });
          }
          return { ...rec, reactions };
        }
        return rec;
      })
    );
  };

  const addForumThread = (title: string, category: string, bodyText: string) => {
    const newThread: ForumThread = {
      id: `thr-${Date.now()}`,
      title,
      authorId: currentUser.id,
      repliesCount: 1,
      views: 1,
      category,
      date: new Date().toISOString().split('T')[0],
      replies: [
        {
          id: `rep-${Date.now()}`,
          authorId: currentUser.id,
          text: bodyText,
          date: new Date().toISOString().split('T')[0],
        },
      ],
    };

    setForumThreads((prev) => [newThread, ...prev]);
    updateCurrentUser({ participationScore: currentUser.participationScore + 10 });
  };

  const addReplyToForumThread = (threadId: string, replyText: string) => {
    const newReply = {
      id: `rep-${Date.now()}`,
      authorId: currentUser.id,
      text: replyText,
      date: new Date().toISOString().split('T')[0],
    };

    setForumThreads((prev) =>
      prev.map((thr) => {
        if (thr.id === threadId) {
          return {
            ...thr,
            repliesCount: thr.repliesCount + 1,
            replies: [...thr.replies, newReply],
          };
        }
        return thr;
      })
    );
    updateCurrentUser({ participationScore: currentUser.participationScore + 3 });
  };

  const rsvpToEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id === id) {
          const wasRsvped = evt.userRsvped;
          return {
            ...evt,
            userRsvped: !wasRsvped,
            rsvps: wasRsvped ? evt.rsvps - 1 : evt.rsvps + 1,
          };
        }
        return evt;
      })
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        updateCurrentUser,
        employees,
        recognitions,
        addRecognition,
        likeRecognition,
        addCommentToRecognition,
        reactToRecognition,
        forumThreads,
        addForumThread,
        addReplyToForumThread,
        events,
        rsvpToEvent,
        notifications,
        dismissNotification,
        clearAllNotifications,
        searchQuery,
        setSearchQuery,
        theme,
        toggleTheme,
        isSidebarOpen,
        toggleSidebar,

        // Auth
        isAuthenticated,
        currentUserRole,
        viewMode,
        login,
        logout,
        registerUser,
        setViewMode,

        // Reactive Lists
        announcements,
        faqItems: faqItemsState,
        handbookCategories: handbookCategoriesState,
        albums: albumsState,

        // Admin Modifiers
        addAnnouncement,
        deleteAnnouncement,
        addEmployee,
        editEmployee,
        deleteEmployee,
        deleteRecognition,
        deleteForumThread,
        deleteForumReply,
        addFAQ,
        deleteFAQ,
        addAlbum,
        addPolicy,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
