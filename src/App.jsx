import React, { useState, useEffect, useCallback } from 'react';

const HOURS = [];
for (let h = 7; h <= 21; h++) {
  HOURS.push(`${h.toString().padStart(2, '0')}:00`);
  HOURS.push(`${h.toString().padStart(2, '0')}:30`);
}

const DAYS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const DAYS_FULL = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MONTHS_PT = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

const initialClasses = [
  { id: 1, student: 'Carlos Silva', professorId: 2, date: '2025-03-31', time: '09:00', status: 'scheduled' },
  { id: 2, student: 'Ana Paula', professorId: 2, date: '2025-03-31', time: '10:30', status: 'scheduled' },
  { id: 3, student: 'Turma Avançado', professorId: 2, date: '2025-03-31', time: '14:00', status: 'scheduled' },
  { id: 4, student: 'Roberto Santos', professorId: 3, date: '2025-03-31', time: '15:00', status: 'scheduled' },
  { id: 5, student: 'Carlos Silva', professorId: 2, date: '2025-04-01', time: '09:00', status: 'scheduled' },
  { id: 6, student: 'Ana Paula', professorId: 2, date: '2025-04-01', time: '10:30', status: 'scheduled' },
  { id: 7, student: 'Fernanda Lima', professorId: 3, date: '2025-04-01', time: '16:00', status: 'scheduled' },
  { id: 8, student: 'Roberto Santos', professorId: 3, date: '2025-04-02', time: '15:00', status: 'scheduled' },
  { id: 9, student: 'Turma Avançado', professorId: 2, date: '2025-04-02', time: '14:00', status: 'scheduled' },
  { id: 10, student: 'Carlos Silva', professorId: 2, date: '2025-04-03', time: '09:00', status: 'scheduled' },
  { id: 11, student: 'Carlos Silva', professorId: 2, date: '2025-03-28', time: '09:00', status: 'present' },
  { id: 12, student: 'Ana Paula', professorId: 2, date: '2025-03-28', time: '10:30', status: 'absent' },
  { id: 13, student: 'Roberto Santos', professorId: 3, date: '2025-03-28', time: '15:00', status: 'present' },
  { id: 14, student: 'Turma Avançado', professorId: 2, date: '2025-03-27', time: '14:00', status: 'present' },
  { id: 15, student: 'Carlos Silva', professorId: 2, date: '2025-03-26', time: '09:00', status: 'present' },
  { id: 16, student: 'Ana Paula', professorId: 2, date: '2025-03-26', time: '10:30', status: 'present' },
  { id: 17, student: 'Fernanda Lima', professorId: 3, date: '2025-03-25', time: '16:00', status: 'absent' },
];

const initialUsers = [
  { id: 1, name: 'Administrador', email: 'admin@escola.com', password: '123', role: 'admin' },
  { id: 2, name: 'Maria Eduarda', email: 'maria@escola.com', password: '123', role: 'professor' },
  { id: 3, name: 'João Pedro', email: 'joao@escola.com', password: '123', role: 'professor' },
];

// CSS Animations
const globalStyles = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
  
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes ripple {
    to { transform: scale(4); opacity: 0; }
  }
  
  @keyframes checkmark {
    0% { stroke-dashoffset: 100; }
    100% { stroke-dashoffset: 0; }
  }
  
  @keyframes bounceIn {
    0% { opacity: 0; transform: scale(0.3); }
    50% { transform: scale(1.05); }
    70% { transform: scale(0.9); }
    100% { opacity: 1; transform: scale(1); }
  }
  
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }
  
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.5); }
    50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8); }
  }

  * {
    box-sizing: border-box;
  }
  
  body {
    margin: 0;
    padding: 0;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: rgba(0,0,0,0.05);
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: rgba(99, 102, 241, 0.3);
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(99, 102, 241, 0.5);
  }
`;

export default function App() {
  const [classes, setClasses] = useState(initialClasses);
  const [users] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pageTransition, setPageTransition] = useState(false);
  
  const [showModal, setShowModal] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [newClassName, setNewClassName] = useState('');
  const [repeatDays, setRepeatDays] = useState([]);
  const [repeatWeeks, setRepeatWeeks] = useState(4);
  const [filterProfessor, setFilterProfessor] = useState('all');
  const [hoveredCell, setHoveredCell] = useState(null);
  const [notification, setNotification] = useState(null);

  // Inject global styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = globalStyles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Notification system
  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  // Date functions
  const getWeekDates = (date) => {
    const start = new Date(date);
    const day = start.getDay();
    start.setDate(start.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  };

  const formatDateKey = (date) => date.toISOString().split('T')[0];

  const navigateWeek = (dir) => {
    setPageTransition(true);
    setTimeout(() => {
      const d = new Date(currentDate);
      d.setDate(d.getDate() + dir * 7);
      setCurrentDate(d);
      setPageTransition(false);
    }, 150);
  };

  const goToToday = () => {
    setPageTransition(true);
    setTimeout(() => {
      setCurrentDate(new Date());
      setPageTransition(false);
    }, 150);
  };

  // Login
  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const user = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
      if (user) {
        setCurrentUser(user);
        setCurrentView('calendar');
        setLoginError('');
      } else {
        setLoginError('Email ou senha incorretos');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setPageTransition(true);
    setTimeout(() => {
      setCurrentUser(null);
      setCurrentView('login');
      setLoginForm({ email: '', password: '' });
      setPageTransition(false);
    }, 200);
  };

  const changeView = (view) => {
    setPageTransition(true);
    setTimeout(() => {
      setCurrentView(view);
      setPageTransition(false);
    }, 150);
  };

  // Classes
  const getClassesForSlot = (dateKey, time, profId = null) => {
    return classes.filter(c => {
      const matchDate = c.date === dateKey;
      const matchTime = c.time === time;
      const matchProf = profId ? c.professorId === profId : 
        (filterProfessor === 'all' || c.professorId === parseInt(filterProfessor));
      return matchDate && matchTime && matchProf;
    });
  };

  const getProfessorName = (id) => users.find(u => u.id === id)?.name || '';
  const getProfessorColor = (id) => {
    const colors = { 
      2: { primary: '#8b5cf6', light: '#ede9fe', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)' }, 
      3: { primary: '#06b6d4', light: '#cffafe', gradient: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)' }, 
      4: { primary: '#f59e0b', light: '#fef3c7', gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)' }, 
      5: { primary: '#ec4899', light: '#fce7f3', gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)' }
    };
    return colors[id] || colors[2];
  };

  // Create class
  const handleSlotClick = (date, time) => {
    setSelectedSlot({ date: formatDateKey(date), time, dayOfWeek: date.getDay() });
    setNewClassName('');
    setRepeatDays([date.getDay()]);
    setRepeatWeeks(4);
    setShowModal('create');
  };

  const toggleRepeatDay = (day) => {
    setRepeatDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const createClass = () => {
    if (!newClassName.trim()) return;
    
    const profId = currentUser.role === 'professor' ? currentUser.id : 2;
    const newClasses = [];
    const startDate = new Date(selectedSlot.date + 'T12:00:00');
    
    for (let week = 0; week < repeatWeeks; week++) {
      repeatDays.forEach(dayOfWeek => {
        const classDate = new Date(startDate);
        classDate.setDate(classDate.getDate() - classDate.getDay());
        classDate.setDate(classDate.getDate() + (week * 7) + dayOfWeek);
        
        if (classDate >= startDate || week > 0) {
          newClasses.push({
            id: Date.now() + Math.random(),
            student: newClassName.trim(),
            professorId: profId,
            date: formatDateKey(classDate),
            time: selectedSlot.time,
            status: 'scheduled'
          });
        }
      });
    }
    
    setClasses(prev => [...prev, ...newClasses]);
    setShowModal(null);
    showNotification(`${newClasses.length} aulas criadas com sucesso!`);
  };

  const handleClassClick = (cls, e) => {
    e.stopPropagation();
    setSelectedClass(cls);
    setShowModal('class');
  };

  const markAttendance = (status) => {
    setClasses(prev => prev.map(c => 
      c.id === selectedClass.id ? { ...c, status } : c
    ));
    setShowModal(null);
    showNotification(status === 'present' ? 'Presença registrada!' : 'Falta registrada!', status === 'present' ? 'success' : 'warning');
  };

  const deleteClass = () => {
    setClasses(prev => prev.filter(c => c.id !== selectedClass.id));
    setShowModal(null);
    showNotification('Aula excluída', 'warning');
  };

  // Weekly summary
  const getWeeklySummary = () => {
    const weekDates = getWeekDates(currentDate);
    const startDate = formatDateKey(weekDates[0]);
    const endDate = formatDateKey(weekDates[6]);
    
    const weekClasses = classes.filter(c => c.date >= startDate && c.date <= endDate);
    const professors = users.filter(u => u.role === 'professor');
    
    return professors.map(prof => {
      const profClasses = weekClasses.filter(c => c.professorId === prof.id);
      return {
        professor: prof.name,
        professorId: prof.id,
        total: profClasses.length,
        present: profClasses.filter(c => c.status === 'present').length,
        absent: profClasses.filter(c => c.status === 'absent').length,
        pending: profClasses.filter(c => c.status === 'scheduled').length,
        classes: profClasses.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
      };
    });
  };

  // ========== STYLES ==========
  const theme = {
    primary: '#6366f1',
    primaryLight: '#e0e7ff',
    primaryDark: '#4f46e5',
    success: '#10b981',
    successLight: '#d1fae5',
    danger: '#ef4444',
    dangerLight: '#fee2e2',
    warning: '#f59e0b',
    warningLight: '#fef3c7',
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
    },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    gradientSubtle: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%)',
  };

  const styles = {
    // Global
    app: {
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${theme.gray[50]} 0%, ${theme.gray[100]} 100%)`,
      color: theme.gray[800],
    },

    // Login
    loginContainer: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    },
    loginBg: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at 30% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)',
    },
    loginCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '48px 40px',
      width: '100%',
      maxWidth: '420px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
      animation: 'bounceIn 0.6s ease-out',
      position: 'relative',
      zIndex: 1,
    },
    loginLogo: {
      width: '80px',
      height: '80px',
      background: theme.gradient,
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '36px',
      margin: '0 auto 24px',
      boxShadow: '0 10px 40px -10px rgba(102, 126, 234, 0.5)',
      animation: 'float 3s ease-in-out infinite',
    },
    loginTitle: {
      fontSize: '28px',
      fontWeight: '700',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '8px',
    },
    loginSubtitle: {
      fontSize: '15px',
      color: theme.gray[500],
      textAlign: 'center',
      marginBottom: '32px',
    },
    inputGroup: {
      position: 'relative',
      marginBottom: '20px',
    },
    inputIcon: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '18px',
      color: theme.gray[400],
      transition: 'color 0.3s ease',
    },
    input: {
      width: '100%',
      padding: '16px 16px 16px 48px',
      border: `2px solid ${theme.gray[200]}`,
      borderRadius: '12px',
      fontSize: '15px',
      outline: 'none',
      transition: 'all 0.3s ease',
      backgroundColor: theme.gray[50],
    },
    inputFocused: {
      borderColor: theme.primary,
      backgroundColor: '#fff',
      boxShadow: `0 0 0 4px ${theme.primaryLight}`,
    },
    loginBtn: {
      width: '100%',
      padding: '16px',
      background: theme.gradient,
      border: 'none',
      borderRadius: '12px',
      color: '#fff',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
      marginTop: '8px',
    },
    loginBtnHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 40px -10px rgba(102, 126, 234, 0.5)',
    },
    loginError: {
      background: theme.dangerLight,
      color: theme.danger,
      padding: '14px 16px',
      borderRadius: '12px',
      marginBottom: '20px',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      animation: 'slideDown 0.3s ease-out',
    },
    loginHelp: {
      marginTop: '28px',
      padding: '20px',
      background: theme.gray[50],
      borderRadius: '12px',
      fontSize: '13px',
      color: theme.gray[600],
      lineHeight: '1.6',
    },

    // Header
    header: {
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${theme.gray[200]}`,
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      animation: 'slideDown 0.4s ease-out',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    logoIcon: {
      width: '42px',
      height: '42px',
      background: theme.gradient,
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
    },
    logoText: {
      fontSize: '20px',
      fontWeight: '700',
      background: theme.gradient,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    navGroup: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginLeft: '16px',
    },
    navArrow: {
      width: '36px',
      height: '36px',
      border: 'none',
      background: 'transparent',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '20px',
      color: theme.gray[600],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
    },
    navArrowHover: {
      background: theme.gray[100],
      color: theme.primary,
    },
    todayBtn: {
      padding: '8px 20px',
      background: '#fff',
      border: `1px solid ${theme.gray[200]}`,
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      color: theme.gray[700],
      transition: 'all 0.2s ease',
    },
    todayBtnHover: {
      borderColor: theme.primary,
      color: theme.primary,
      background: theme.primaryLight,
    },
    dateTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: theme.gray[800],
    },
    navTabs: {
      display: 'flex',
      gap: '4px',
      background: theme.gray[100],
      padding: '4px',
      borderRadius: '12px',
      marginLeft: 'auto',
    },
    navTab: {
      padding: '10px 20px',
      border: 'none',
      background: 'transparent',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      color: theme.gray[600],
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    navTabActive: {
      background: '#fff',
      color: theme.primary,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
    userPill: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '6px 6px 6px 16px',
      background: theme.gray[100],
      borderRadius: '100px',
      marginLeft: '16px',
    },
    userAvatar: {
      width: '32px',
      height: '32px',
      background: theme.gradient,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      color: '#fff',
      fontWeight: '600',
    },
    logoutBtn: {
      padding: '8px 16px',
      border: 'none',
      background: 'transparent',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '13px',
      color: theme.gray[500],
      transition: 'all 0.2s ease',
    },
    logoutBtnHover: {
      color: theme.danger,
      background: theme.dangerLight,
    },

    // Filter & Legend
    toolbar: {
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      borderBottom: `1px solid ${theme.gray[200]}`,
      background: '#fff',
      animation: 'slideDown 0.4s ease-out 0.1s both',
    },
    filterSelect: {
      padding: '10px 36px 10px 16px',
      border: `1px solid ${theme.gray[200]}`,
      borderRadius: '10px',
      fontSize: '14px',
      outline: 'none',
      cursor: 'pointer',
      appearance: 'none',
      background: `#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%236b7280' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10l-5 5z'/%3E%3C/svg%3E") right 12px center no-repeat`,
      transition: 'all 0.2s ease',
    },
    filterSelectFocus: {
      borderColor: theme.primary,
      boxShadow: `0 0 0 3px ${theme.primaryLight}`,
    },
    legend: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginLeft: 'auto',
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '13px',
      color: theme.gray[600],
    },
    legendDot: {
      width: '12px',
      height: '12px',
      borderRadius: '4px',
    },

    // Calendar
    calendarWrapper: {
      padding: '24px',
      animation: pageTransition ? 'fadeIn 0.3s ease-out reverse' : 'fadeIn 0.4s ease-out 0.2s both',
    },
    calendarContainer: {
      background: '#fff',
      borderRadius: '20px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
      overflow: 'hidden',
      border: `1px solid ${theme.gray[200]}`,
    },
    calendarHeader: {
      display: 'grid',
      gridTemplateColumns: '70px repeat(7, 1fr)',
      borderBottom: `1px solid ${theme.gray[200]}`,
    },
    dayHeaderCell: {
      padding: '20px 8px',
      textAlign: 'center',
      borderRight: `1px solid ${theme.gray[100]}`,
    },
    dayHeaderLabel: {
      fontSize: '12px',
      fontWeight: '600',
      color: theme.gray[400],
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '8px',
    },
    dayHeaderNumber: {
      fontSize: '28px',
      fontWeight: '600',
      color: theme.gray[800],
      transition: 'all 0.3s ease',
    },
    dayHeaderToday: {
      width: '48px',
      height: '48px',
      background: theme.gradient,
      borderRadius: '14px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
    },
    calendarBody: {
      display: 'grid',
      gridTemplateColumns: '70px repeat(7, 1fr)',
      maxHeight: 'calc(100vh - 320px)',
      overflowY: 'auto',
    },
    timeLabel: {
      padding: '0 12px',
      fontSize: '11px',
      fontWeight: '500',
      color: theme.gray[400],
      textAlign: 'right',
      height: '28px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
      borderRight: `1px solid ${theme.gray[100]}`,
    },
    cell: {
      height: '28px',
      borderRight: `1px solid ${theme.gray[100]}`,
      borderBottom: `1px solid ${theme.gray[50]}`,
      position: 'relative',
      cursor: 'pointer',
      transition: 'background 0.15s ease',
    },
    cellHover: {
      background: theme.gray[50],
    },
    cellHourLine: {
      borderBottomColor: theme.gray[200],
    },
    event: {
      position: 'absolute',
      left: '3px',
      right: '3px',
      top: '2px',
      padding: '4px 8px',
      borderRadius: '6px',
      fontSize: '12px',
      fontWeight: '500',
      cursor: 'pointer',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      zIndex: 1,
      transition: 'all 0.2s ease',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
    eventHover: {
      transform: 'scale(1.02)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      zIndex: 10,
    },
    eventScheduled: {
      background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
      color: theme.primary,
      borderLeft: `3px solid ${theme.primary}`,
    },
    eventPresent: {
      background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
      color: theme.success,
      borderLeft: `3px solid ${theme.success}`,
    },
    eventAbsent: {
      background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
      color: theme.danger,
      borderLeft: `3px solid ${theme.danger}`,
    },

    // Modal
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(17, 24, 39, 0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '10vh',
      zIndex: 100,
      animation: 'fadeIn 0.2s ease-out',
    },
    modalContent: {
      background: '#fff',
      borderRadius: '20px',
      width: '440px',
      maxWidth: '95%',
      maxHeight: '85vh',
      overflow: 'auto',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      animation: 'scaleIn 0.3s ease-out',
    },
    modalHeader: {
      padding: '24px 24px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    modalClose: {
      width: '36px',
      height: '36px',
      border: 'none',
      background: theme.gray[100],
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '20px',
      color: theme.gray[500],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
    },
    modalCloseHover: {
      background: theme.gray[200],
      color: theme.gray[700],
    },
    modalBody: {
      padding: '24px',
    },
    modalInput: {
      width: '100%',
      padding: '16px 20px',
      border: `2px solid ${theme.gray[200]}`,
      borderRadius: '14px',
      fontSize: '16px',
      outline: 'none',
      transition: 'all 0.3s ease',
      marginBottom: '24px',
    },
    modalInputFocus: {
      borderColor: theme.primary,
      boxShadow: `0 0 0 4px ${theme.primaryLight}`,
    },
    modalLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: theme.gray[700],
      marginBottom: '12px',
      display: 'block',
    },
    modalInfo: {
      background: theme.gray[50],
      padding: '16px 20px',
      borderRadius: '14px',
      marginBottom: '24px',
      fontSize: '14px',
      color: theme.gray[600],
      lineHeight: '1.8',
    },
    daySelector: {
      display: 'flex',
      gap: '8px',
      marginBottom: '24px',
    },
    dayChip: {
      width: '44px',
      height: '44px',
      border: `2px solid ${theme.gray[200]}`,
      borderRadius: '12px',
      background: '#fff',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '600',
      color: theme.gray[500],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s ease',
    },
    dayChipActive: {
      borderColor: theme.primary,
      background: theme.primary,
      color: '#fff',
      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
      transform: 'scale(1.05)',
    },
    modalSelect: {
      width: '100%',
      padding: '14px 20px',
      border: `2px solid ${theme.gray[200]}`,
      borderRadius: '14px',
      fontSize: '15px',
      outline: 'none',
      cursor: 'pointer',
      marginBottom: '24px',
      appearance: 'none',
      background: `#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%236b7280' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10l-5 5z'/%3E%3C/svg%3E") right 16px center no-repeat`,
    },
    btn: {
      padding: '14px 28px',
      border: 'none',
      borderRadius: '12px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    btnPrimary: {
      background: theme.gradient,
      color: '#fff',
      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
    },
    btnPrimaryHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)',
    },
    btnSuccess: {
      background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      color: '#fff',
    },
    btnDanger: {
      background: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      color: '#fff',
    },
    btnGhost: {
      background: 'transparent',
      color: theme.gray[600],
      border: `1px solid ${theme.gray[200]}`,
    },
    btnGhostDanger: {
      background: 'transparent',
      color: theme.danger,
      border: `1px solid ${theme.dangerLight}`,
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '8px 16px',
      borderRadius: '100px',
      fontSize: '13px',
      fontWeight: '600',
    },

    // Summary
    summaryContainer: {
      padding: '24px',
      maxWidth: '1100px',
      margin: '0 auto',
      animation: pageTransition ? 'fadeIn 0.3s ease-out reverse' : 'fadeIn 0.4s ease-out 0.2s both',
    },
    summaryHeader: {
      marginBottom: '32px',
    },
    summaryTitle: {
      fontSize: '28px',
      fontWeight: '700',
      color: theme.gray[800],
      marginBottom: '8px',
    },
    summarySubtitle: {
      fontSize: '15px',
      color: theme.gray[500],
    },
    summaryCard: {
      background: '#fff',
      borderRadius: '20px',
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
      marginBottom: '24px',
      overflow: 'hidden',
      border: `1px solid ${theme.gray[200]}`,
      animation: 'slideUp 0.5s ease-out',
    },
    summaryCardHeader: {
      padding: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: `1px solid ${theme.gray[100]}`,
    },
    summaryProfName: {
      fontSize: '18px',
      fontWeight: '600',
      color: theme.gray[800],
    },
    summaryProfSub: {
      fontSize: '14px',
      color: theme.gray[500],
      marginTop: '4px',
    },
    summaryStats: {
      display: 'flex',
      gap: '32px',
    },
    summaryStat: {
      textAlign: 'center',
    },
    summaryStatNum: {
      fontSize: '32px',
      fontWeight: '700',
    },
    summaryStatLabel: {
      fontSize: '12px',
      color: theme.gray[500],
      marginTop: '4px',
    },
    summaryTable: {
      width: '100%',
      borderCollapse: 'collapse',
    },
    summaryTh: {
      textAlign: 'left',
      padding: '14px 24px',
      fontSize: '12px',
      fontWeight: '600',
      color: theme.gray[500],
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      background: theme.gray[50],
    },
    summaryTd: {
      padding: '16px 24px',
      fontSize: '14px',
      borderTop: `1px solid ${theme.gray[100]}`,
    },

    // Notification
    notification: {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      padding: '16px 24px',
      borderRadius: '14px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '14px',
      fontWeight: '500',
      zIndex: 200,
      animation: 'slideInRight 0.3s ease-out',
    },
    notificationSuccess: {
      background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      color: '#fff',
    },
    notificationWarning: {
      background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      color: '#fff',
    },

    // Loading
    spinner: {
      width: '20px',
      height: '20px',
      border: '3px solid rgba(255,255,255,0.3)',
      borderTopColor: '#fff',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    },
  };

  // Add spin keyframe
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // ========== LOGIN ==========
  if (currentView === 'login') {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginBg}></div>
        <div style={styles.loginCard}>
          <div style={styles.loginLogo}>📅</div>
          <h1 style={styles.loginTitle}>Agenda de Aulas</h1>
          <p style={styles.loginSubtitle}>Faça login para acessar sua agenda</p>
          
          {loginError && (
            <div style={styles.loginError}>
              <span>⚠️</span>
              {loginError}
            </div>
          )}
          
          <div style={styles.inputGroup}>
            <span style={styles.inputIcon}>📧</span>
            <input
              type="email"
              placeholder="Seu email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              style={styles.input}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocused)}
              onBlur={(e) => { e.target.style.borderColor = theme.gray[200]; e.target.style.boxShadow = 'none'; e.target.style.backgroundColor = theme.gray[50]; }}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <span style={styles.inputIcon}>🔒</span>
            <input
              type="password"
              placeholder="Sua senha"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              style={styles.input}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              onFocus={(e) => Object.assign(e.target.style, styles.inputFocused)}
              onBlur={(e) => { e.target.style.borderColor = theme.gray[200]; e.target.style.boxShadow = 'none'; e.target.style.backgroundColor = theme.gray[50]; }}
            />
          </div>
          
          <button
            onClick={handleLogin}
            style={styles.loginBtn}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.loginBtnHover)}
            onMouseLeave={(e) => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none'; }}
            disabled={isLoading}
          >
            {isLoading ? <div style={styles.spinner}></div> : 'Entrar'}
          </button>
          
          <div style={styles.loginHelp}>
            <strong style={{ color: theme.gray[700] }}>Contas de demonstração:</strong><br /><br />
            <span style={{ color: theme.primary }}>admin@escola.com</span> · maria@escola.com · joao@escola.com<br />
            Senha: <strong>123</strong>
          </div>
        </div>
      </div>
    );
  }

  const weekDates = getWeekDates(currentDate);
  const today = formatDateKey(new Date());
  const professors = users.filter(u => u.role === 'professor');

  // ========== MAIN APP ==========
  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>📅</div>
          <span style={styles.logoText}>ClassAgenda</span>
        </div>
        
        <div style={styles.navGroup}>
          <button
            style={styles.todayBtn}
            onClick={goToToday}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.todayBtnHover)}
            onMouseLeave={(e) => { e.target.style.borderColor = theme.gray[200]; e.target.style.color = theme.gray[700]; e.target.style.background = '#fff'; }}
          >
            Hoje
          </button>
          <button
            style={styles.navArrow}
            onClick={() => navigateWeek(-1)}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.navArrowHover)}
            onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = theme.gray[600]; }}
          >
            ‹
          </button>
          <button
            style={styles.navArrow}
            onClick={() => navigateWeek(1)}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.navArrowHover)}
            onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = theme.gray[600]; }}
          >
            ›
          </button>
          <span style={styles.dateTitle}>{MONTHS_PT[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
        </div>
        
        <div style={styles.navTabs}>
          <button
            style={{ ...styles.navTab, ...(currentView === 'calendar' ? styles.navTabActive : {}) }}
            onClick={() => changeView('calendar')}
          >
            <span>📅</span> Calendário
          </button>
          {currentUser?.role === 'admin' && (
            <button
              style={{ ...styles.navTab, ...(currentView === 'summary' ? styles.navTabActive : {}) }}
              onClick={() => changeView('summary')}
            >
              <span>📊</span> Resumo
            </button>
          )}
        </div>
        
        <div style={styles.userPill}>
          <span style={{ fontSize: '14px', color: theme.gray[600] }}>{currentUser?.name}</span>
          <div style={styles.userAvatar}>{currentUser?.name?.charAt(0)}</div>
        </div>
        
        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
          onMouseEnter={(e) => Object.assign(e.target.style, styles.logoutBtnHover)}
          onMouseLeave={(e) => { e.target.style.color = theme.gray[500]; e.target.style.background = 'transparent'; }}
        >
          Sair
        </button>
      </header>

      {/* Toolbar */}
      {currentView === 'calendar' && (
        <div style={styles.toolbar}>
          {currentUser?.role === 'admin' && (
            <select
              style={styles.filterSelect}
              value={filterProfessor}
              onChange={(e) => setFilterProfessor(e.target.value)}
              onFocus={(e) => Object.assign(e.target.style, styles.filterSelectFocus)}
              onBlur={(e) => { e.target.style.borderColor = theme.gray[200]; e.target.style.boxShadow = 'none'; }}
            >
              <option value="all">Todos os professores</option>
              {professors.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          )}
          
          {currentUser?.role === 'admin' && filterProfessor === 'all' && (
            <div style={styles.legend}>
              {professors.map(p => (
                <div key={p.id} style={styles.legendItem}>
                  <div style={{ ...styles.legendDot, background: getProfessorColor(p.id).gradient }}></div>
                  {p.name}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Calendar View */}
      {currentView === 'calendar' && (
        <div style={styles.calendarWrapper}>
          <div style={styles.calendarContainer}>
            {/* Header */}
            <div style={styles.calendarHeader}>
              <div></div>
              {weekDates.map((date, i) => {
                const isToday = formatDateKey(date) === today;
                return (
                  <div key={i} style={styles.dayHeaderCell}>
                    <div style={styles.dayHeaderLabel}>{DAYS_PT[date.getDay()]}</div>
                    <div style={isToday ? styles.dayHeaderToday : styles.dayHeaderNumber}>
                      {date.getDate()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Body */}
            <div style={styles.calendarBody}>
              {HOURS.map((hour, hi) => (
                <React.Fragment key={hour}>
                  <div style={styles.timeLabel}>
                    {hour.endsWith(':00') && <span>{hour}</span>}
                  </div>
                  {weekDates.map((date, di) => {
                    const dateKey = formatDateKey(date);
                    const profId = currentUser?.role === 'professor' ? currentUser.id : null;
                    const slotClasses = getClassesForSlot(dateKey, hour, profId);
                    const cellKey = `${hi}-${di}`;
                    const isHourLine = hour.endsWith(':00');
                    
                    return (
                      <div
                        key={cellKey}
                        style={{
                          ...styles.cell,
                          ...(hoveredCell === cellKey ? styles.cellHover : {}),
                          ...(isHourLine ? styles.cellHourLine : {}),
                        }}
                        onClick={() => handleSlotClick(date, hour)}
                        onMouseEnter={() => setHoveredCell(cellKey)}
                        onMouseLeave={() => setHoveredCell(null)}
                      >
                        {slotClasses.map(cls => {
                          const statusStyle = cls.status === 'present' ? styles.eventPresent : 
                                             cls.status === 'absent' ? styles.eventAbsent : styles.eventScheduled;
                          const profColor = currentUser?.role === 'admin' ? getProfessorColor(cls.professorId) : null;
                          
                          return (
                            <div
                              key={cls.id}
                              onClick={(e) => handleClassClick(cls, e)}
                              style={{
                                ...styles.event,
                                ...statusStyle,
                                ...(profColor ? { borderLeftColor: profColor.primary } : {}),
                              }}
                              onMouseEnter={(e) => Object.assign(e.target.style, styles.eventHover)}
                              onMouseLeave={(e) => { e.target.style.transform = 'none'; e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'; e.target.style.zIndex = '1'; }}
                            >
                              {cls.student}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Summary View */}
      {currentView === 'summary' && (
        <div style={styles.summaryContainer}>
          <div style={styles.summaryHeader}>
            <h1 style={styles.summaryTitle}>Resumo Semanal</h1>
            <p style={styles.summarySubtitle}>
              {weekDates[0].toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })} — {weekDates[6].toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          {getWeeklySummary().map((summary, idx) => {
            const profColor = getProfessorColor(summary.professorId);
            return (
              <div key={summary.professorId} style={{ ...styles.summaryCard, animationDelay: `${idx * 0.1}s` }}>
                <div style={{ ...styles.summaryCardHeader, borderLeft: `4px solid ${profColor.primary}` }}>
                  <div>
                    <div style={styles.summaryProfName}>{summary.professor}</div>
                    <div style={styles.summaryProfSub}>{summary.total} aulas programadas</div>
                  </div>
                  <div style={styles.summaryStats}>
                    <div style={styles.summaryStat}>
                      <div style={{ ...styles.summaryStatNum, color: theme.success }}>{summary.present}</div>
                      <div style={styles.summaryStatLabel}>Realizadas</div>
                    </div>
                    <div style={styles.summaryStat}>
                      <div style={{ ...styles.summaryStatNum, color: theme.danger }}>{summary.absent}</div>
                      <div style={styles.summaryStatLabel}>Faltas</div>
                    </div>
                    <div style={styles.summaryStat}>
                      <div style={{ ...styles.summaryStatNum, color: theme.primary }}>{summary.pending}</div>
                      <div style={styles.summaryStatLabel}>Pendentes</div>
                    </div>
                  </div>
                </div>
                
                {summary.classes.length > 0 && (
                  <table style={styles.summaryTable}>
                    <thead>
                      <tr>
                        <th style={styles.summaryTh}>Dia</th>
                        <th style={styles.summaryTh}>Horário</th>
                        <th style={styles.summaryTh}>Aluno</th>
                        <th style={styles.summaryTh}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summary.classes.map(cls => {
                        const classDate = new Date(cls.date + 'T12:00:00');
                        const statusConfig = {
                          scheduled: { bg: theme.primaryLight, color: theme.primary, icon: '⏳', text: 'Pendente' },
                          present: { bg: theme.successLight, color: theme.success, icon: '✓', text: 'Realizada' },
                          absent: { bg: theme.dangerLight, color: theme.danger, icon: '✕', text: 'Faltou' }
                        };
                        const status = statusConfig[cls.status];
                        
                        return (
                          <tr key={cls.id}>
                            <td style={styles.summaryTd}>
                              {DAYS_FULL[classDate.getDay()]}
                            </td>
                            <td style={styles.summaryTd}>
                              <strong>{cls.time}</strong>
                            </td>
                            <td style={styles.summaryTd}>{cls.student}</td>
                            <td style={styles.summaryTd}>
                              <span style={{ ...styles.badge, background: status.bg, color: status.color }}>
                                {status.icon} {status.text}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Create */}
      {showModal === 'create' && (
        <div style={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '600', color: theme.gray[800] }}>Nova Aula</h2>
              </div>
              <button
                style={styles.modalClose}
                onClick={() => setShowModal(null)}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.modalCloseHover)}
                onMouseLeave={(e) => { e.target.style.background = theme.gray[100]; e.target.style.color = theme.gray[500]; }}
              >
                ×
              </button>
            </div>
            <div style={styles.modalBody}>
              <input
                type="text"
                placeholder="Nome do aluno ou turma"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                style={styles.modalInput}
                autoFocus
                onFocus={(e) => Object.assign(e.target.style, styles.modalInputFocus)}
                onBlur={(e) => { e.target.style.borderColor = theme.gray[200]; e.target.style.boxShadow = 'none'; }}
              />
              
              <div style={styles.modalInfo}>
                <strong>📅 {new Date(selectedSlot.date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</strong><br />
                🕐 {selectedSlot.time}
              </div>
              
              <label style={styles.modalLabel}>Repetir nos dias:</label>
              <div style={styles.daySelector}>
                {DAYS_PT.map((day, i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.dayChip,
                      ...(repeatDays.includes(i) ? styles.dayChipActive : {})
                    }}
                    onClick={() => toggleRepeatDay(i)}
                  >
                    {day.charAt(0)}
                  </div>
                ))}
              </div>
              
              <label style={styles.modalLabel}>Por quantas semanas?</label>
              <select
                value={repeatWeeks}
                onChange={(e) => setRepeatWeeks(parseInt(e.target.value))}
                style={styles.modalSelect}
              >
                <option value={1}>Apenas esta semana</option>
                <option value={4}>4 semanas (1 mês)</option>
                <option value={8}>8 semanas (2 meses)</option>
                <option value={12}>12 semanas (3 meses)</option>
                <option value={24}>24 semanas (6 meses)</option>
              </select>
              
              <button
                style={{ ...styles.btn, ...styles.btnPrimary, width: '100%' }}
                onClick={createClass}
                disabled={!newClassName.trim()}
                onMouseEnter={(e) => newClassName.trim() && Object.assign(e.target.style, styles.btnPrimaryHover)}
                onMouseLeave={(e) => { e.target.style.transform = 'none'; e.target.style.boxShadow = '0 4px 12px rgba(99, 102, 241, 0.3)'; }}
              >
                Criar Aulas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Class */}
      {showModal === 'class' && selectedClass && (
        <div style={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '600', color: theme.gray[800] }}>{selectedClass.student}</h2>
              </div>
              <button
                style={styles.modalClose}
                onClick={() => setShowModal(null)}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.modalCloseHover)}
                onMouseLeave={(e) => { e.target.style.background = theme.gray[100]; e.target.style.color = theme.gray[500]; }}
              >
                ×
              </button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.modalInfo}>
                <strong>📅 {new Date(selectedClass.date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</strong><br />
                🕐 {selectedClass.time}<br />
                👨‍🏫 {getProfessorName(selectedClass.professorId)}
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                {selectedClass.status === 'scheduled' && (
                  <span style={{ ...styles.badge, background: theme.primaryLight, color: theme.primary }}>⏳ Pendente</span>
                )}
                {selectedClass.status === 'present' && (
                  <span style={{ ...styles.badge, background: theme.successLight, color: theme.success }}>✓ Presente</span>
                )}
                {selectedClass.status === 'absent' && (
                  <span style={{ ...styles.badge, background: theme.dangerLight, color: theme.danger }}>✕ Faltou</span>
                )}
              </div>
              
              {selectedClass.status === 'scheduled' && (
                <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <button
                    style={{ ...styles.btn, ...styles.btnSuccess, flex: 1 }}
                    onClick={() => markAttendance('present')}
                  >
                    ✓ Presente
                  </button>
                  <button
                    style={{ ...styles.btn, ...styles.btnDanger, flex: 1 }}
                    onClick={() => markAttendance('absent')}
                  >
                    ✕ Faltou
                  </button>
                </div>
              )}
              
              <button
                style={{ ...styles.btn, ...styles.btnGhostDanger, width: '100%' }}
                onClick={deleteClass}
              >
                🗑️ Excluir aula
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div style={{
          ...styles.notification,
          ...(notification.type === 'success' ? styles.notificationSuccess : styles.notificationWarning)
        }}>
          <span>{notification.type === 'success' ? '✓' : '⚠️'}</span>
          {notification.message}
        </div>
      )}
    </div>
  );
}
