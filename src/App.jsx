import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, Pause, RotateCcw, Settings, Bell, Moon, Sun, 
  CheckCircle, Clock, Timer, BookOpen, ChartBar, TrendingUp,
  Plus, Trash2, Edit, LogOut, User, ChevronDown, ChevronUp,
  Archive, Target, List, Grid, Calendar, Activity
} from 'lucide-react';

// Header Component
const Header = ({ theme, setTheme, view, setView, setShowSettings }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Target className="w-8 h-8 mr-2 text-blue-500" />
            FocusFlow
          </h1>
          <nav className="hidden md:flex space-x-6">
            {[
              { id: 'timer', label: 'Timer', icon: Timer },
              { id: 'tasks', label: 'Tasks', icon: List },
              { id: 'stats', label: 'Stats', icon: ChartBar },
              { id: 'calendar', label: 'Calendar', icon: Calendar }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  view === item.id 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-medium">
              JD
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

// Timer Display Component
const TimerDisplay = ({ timeLeft, isActive, setIsActive, resetTimer, mode, modes, changeMode }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-center mb-8">
      <div className="flex justify-center space-x-4 mb-6">
        {Object.keys(modes).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              mode === m 
                ? `${modes[m].color} text-white shadow-lg transform scale-105` 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {modes[m].label}
          </button>
        ))}
      </div>

      <div className={`relative w-64 h-64 mx-auto rounded-full ${modes[mode].color} flex items-center justify-center shadow-2xl`}>
        <div className="text-white text-center">
          <div className="text-6xl font-light mb-2">{formatTime(timeLeft)}</div>
          <div className="text-xl opacity-90">{modes[mode].label}</div>
        </div>
      </div>

      <div className="flex justify-center space-x-4 mt-8">
        <button
          onClick={() => setIsActive(!isActive)}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center"
        >
          {isActive ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Reset
        </button>
      </div>
    </div>
  );
};

// Task Item Component
const TaskItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className={`flex items-center p-3 rounded-lg border transition-all duration-200 hover:shadow-md ${
      task.completed ? 'bg-gray-50 border-gray-200 opacity-75' : 'bg-white border-gray-100'
    }`}>
      <button
        onClick={() => toggleTask(task.id)}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-all duration-200 ${
          task.completed 
            ? 'bg-green-500 border-green-500' 
            : 'border-gray-300 hover:border-green-400'
        }`}
      >
        {task.completed && <CheckCircle className="w-3 h-3 text-white" />}
      </button>
      <span className={`flex-grow ${task.completed ? 'line-through text-gray-500' : ''}`}>
        {task.text}
      </span>
      <span className={`text-xs px-2 py-1 rounded-full ml-2 ${
        task.priority === 'high' ? 'bg-red-100 text-red-800' :
        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
        'bg-green-100 text-green-800'
      }`}>
        {task.priority}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        className="ml-3 text-gray-400 hover:text-red-500 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

// Tasks Panel Component
const TasksPanel = ({ tasks, newTask, setNewTask, priority, setPriority, addTask, toggleTask, deleteTask }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <List className="w-5 h-5 mr-2 text-blue-500" />
          Tasks
        </h3>
        <div className="flex items-center space-x-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-2 py-1"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))}
      </div>

      <div className="flex space-x-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
          className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ icon: Icon, value, label, color = 'blue' }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center">
      <div className={`p-3 rounded-lg bg-${color}-100 text-${color}-600 mr-4`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-600">{label}</p>
      </div>
    </div>
  </div>
);

// Stats Panel Component
const StatsPanel = ({ stats }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Timer} value={stats.pomodoros} label="Pomodoros Completed" color="red" />
        <StatCard icon={Clock} value={`${Math.floor(stats.focusTime / 60)}h`} label="Total Focus Time" color="green" />
        <StatCard icon={CheckCircle} value={stats.tasksCompleted} label="Tasks Completed" color="blue" />
        <StatCard icon={TrendingUp} value={stats.streak} label="Day Streak" color="purple" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <ChartBar className="w-5 h-5 mr-2 text-green-500" />
          Weekly Performance
        </h3>
        <div className="h-64 flex items-end justify-around space-x-2">
          {[5, 8, 6, 9, 7, 10, 8].map((height, index) => (
            <div key={index} className="flex flex-col items-center">
              <div 
                className="w-12 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-sm transition-all duration-500 hover:from-blue-600 hover:to-blue-400"
                style={{ height: `${height * 20}px` }}
              ></div>
              <span className="text-xs text-gray-600 mt-2">Day {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Notification Component
const Notification = ({ notifications, showNotification }) => {
  return (
    <div className={`fixed top-4 right-4 transition-all duration-300 transform ${
      showNotification ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      {notifications.slice(-1).map(notification => (
        <div
          key={notification.id}
          className={`bg-white rounded-lg shadow-lg border-l-4 px-4 py-3 min-w-80 ${
            notification.type === 'success' ? 'border-green-500' :
            notification.type === 'error' ? 'border-red-500' :
            notification.type === 'warning' ? 'border-yellow-500' :
            'border-blue-500'
          }`}
        >
          <div className="flex items-start">
            <Bell className={`w-5 h-5 mt-0.5 mr-3 ${
              notification.type === 'success' ? 'text-green-500' :
              notification.type === 'error' ? 'text-red-500' :
              notification.type === 'warning' ? 'text-yellow-500' :
              'text-blue-500'
            }`} />
            <div>
              <p className="text-sm font-medium text-gray-900">{notification.message}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Settings Modal Component
const SettingsModal = ({ showSettings, setShowSettings }) => {
  if (!showSettings) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h3 className="text-xl font-semibold mb-4">Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pomodoro Duration (minutes)
            </label>
            <input
              type="number"
              defaultValue="25"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Short Break Duration (minutes)
            </label>
            <input
              type="number"
              defaultValue="5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Long Break Duration (minutes)
            </label>
            <input
              type="number"
              defaultValue="15"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => setShowSettings(false)}
              className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => setShowSettings(false)}
              className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('pomodoro');
  const [sessions, setSessions] = useState(0);
  const [theme, setTheme] = useState('light');
  const [showSettings, setShowSettings] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete project proposal', completed: false, priority: 'high' },
    { id: 2, text: 'Review team feedback', completed: true, priority: 'medium' },
    { id: 3, text: 'Prepare presentation slides', completed: false, priority: 'high' }
  ]);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('medium');
  const [stats, setStats] = useState({
    pomodoros: 45,
    focusTime: 2700,
    tasksCompleted: 23,
    streak: 7
  });
  const [view, setView] = useState('timer');
  const [notifications, setNotifications] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  const modes = {
    pomodoro: { duration: 25 * 60, color: 'bg-red-500', label: 'Pomodoro' },
    shortBreak: { duration: 5 * 60, color: 'bg-green-500', label: 'Short Break' },
    longBreak: { duration: 15 * 60, color: 'bg-blue-500', label: 'Long Break' }
  };

  const timerRef = useRef(null);

  // Theme effect
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  // Timer logic
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
      setIsActive(false);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    addNotification(`${modes[mode].label} session complete!`, 'success');
    
    if (mode === 'pomodoro') {
      setSessions(prev => prev + 1);
      setStats(prev => ({ ...prev, pomodoros: prev.pomodoros + 1 }));
      
      // Auto switch to break
      if (sessions % 4 === 3) {
        setMode('longBreak');
      } else {
        setMode('shortBreak');
      }
    } else {
      setMode('pomodoro');
    }
    
    setTimeLeft(modes[mode === 'pomodoro' ? 'shortBreak' : 'pomodoro'].duration);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(modes[mode].duration);
  };

  const changeMode = (newMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(modes[newMode].duration);
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks(prev => [...prev, {
        id: Date.now(),
        text: newTask,
        completed: false,
        priority
      }]);
      setNewTask('');
      addNotification('Task added successfully!', 'info');
    }
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    const task = tasks.find(t => t.id === id);
    if (!task.completed) {
      addNotification('Great job completing a task!', 'success');
      setStats(prev => ({ ...prev, tasksCompleted: prev.tasksCompleted + 1 }));
    }
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
    addNotification('Task deleted', 'warning');
  };

  const addNotification = (message, type) => {
    const notification = { id: Date.now(), message, type };
    setNotifications(prev => [...prev, notification]);
    setShowNotification(true);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
      if (notifications.length <= 1) {
        setShowNotification(false);
      }
    }, 3000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Header 
        theme={theme} 
        setTheme={setTheme} 
        view={view} 
        setView={setView} 
        setShowSettings={setShowSettings} 
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'timer' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <TimerDisplay 
                timeLeft={timeLeft}
                isActive={isActive}
                setIsActive={setIsActive}
                resetTimer={resetTimer}
                mode={mode}
                modes={modes}
                changeMode={changeMode}
              />
            </div>
            <div>
              <TasksPanel 
                tasks={tasks}
                newTask={newTask}
                setNewTask={setNewTask}
                priority={priority}
                setPriority={setPriority}
                addTask={addTask}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            </div>
          </div>
        )}

        {view === 'tasks' && (
          <div className="max-w-4xl mx-auto">
            <TasksPanel 
              tasks={tasks}
              newTask={newTask}
              setNewTask={setNewTask}
              priority={priority}
              setPriority={setPriority}
              addTask={addTask}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          </div>
        )}

        {view === 'stats' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Activity className="w-6 h-6 mr-2 text-green-500" />
              Productivity Dashboard
            </h2>
            <StatsPanel stats={stats} />
          </div>
        )}

        {view === 'calendar' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-purple-500" />
                Calendar View
              </h3>
              <div className="text-center py-16 text-gray-500">
                <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Calendar integration coming soon!</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Notification 
        notifications={notifications} 
        showNotification={showNotification} 
      />

      <SettingsModal 
        showSettings={showSettings} 
        setShowSettings={setShowSettings} 
      />
    </div>
  );
};

export default App;