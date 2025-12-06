import React, { useState, useMemo, useEffect, useRef } from 'react';
import { WORKERS as INITIAL_WORKERS, CATEGORIES, DEFAULT_USER } from './constants';
import { Worker, NavigationState, Message, User, ScreenName, Service, Job, Review } from './types';
import WorkerCard from './components/WorkerCard';
import ReviewStats from './components/ReviewStats';

// --- Welcome Screen ---
const WelcomeScreen: React.FC<{ onSignUp: () => void, onLogIn: () => void }> = ({ onSignUp, onLogIn }) => (
  <div className="relative flex h-screen w-full flex-col">
    <div className="absolute inset-0">
      <img alt="Nigerian workers in Lagos" className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" />
      <div className="absolute inset-0 bg-gradient-to-t from-teal-900 via-teal-900/80 to-transparent"></div>
    </div>
    <div className="relative z-10 flex h-full flex-grow flex-col justify-end">
      <div className="flex flex-col gap-8 px-6 pb-12 pt-8 text-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl">
            Connect with Verified Artisans!
          </h1>
          <h2 className="text-base font-normal leading-normal text-zinc-300">
            From Lekki to Ikeja, find trusted skilled workers for any job. Quick, safe, and reliable.
          </h2>
        </div>
        <div className="w-full max-w-sm mx-auto space-y-4">
          <button onClick={onSignUp} className="bg-primary text-white flex w-full items-center justify-center rounded-lg h-12 px-5 text-base font-bold active:bg-teal-600 transition-colors">
            Create Account
          </button>
           <button onClick={onLogIn} className="flex w-full items-center justify-center rounded-lg h-12 px-5 bg-white/20 backdrop-blur-sm text-white text-base font-bold border-2 border-white/50 active:bg-white/30 transition-colors">
            Log In
          </button>
        </div>
      </div>
    </div>
  </div>
);

// --- Registration Screen ---
const RegistrationScreen: React.FC<{ onBack: () => void, onSignUp: () => void, onGoToLogin: () => void }> = ({ onBack, onSignUp, onGoToLogin }) => {
    const [role, setRole] = useState<'CLIENT' | 'PRO'>('CLIENT');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [address, setAddress] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!fullName.trim()) newErrors.fullName = "Full name is required.";
        if (!email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Email is invalid.";
        }
        if (!phone.trim()) newErrors.phone = "Phone number is required.";
        if (!password) {
            newErrors.password = "Password is required.";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters.";
        }
        if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match.";
        if (role === 'PRO' && !address.trim()) newErrors.address = "Business address is required for professionals.";
        if (!agreedToTerms) newErrors.terms = "You must agree to the terms and conditions.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignUpClick = () => {
        if (validate()) {
            console.log("Validation successful. Signing up...");
            onSignUp(); // Navigate to the discovery screen
        }
    };
    
    return (
        <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                <button onClick={onBack} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined text-black dark:text-white text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="flex-1 text-lg font-bold text-center text-black dark:text-white">Create Account</h2>
                <div className="w-10"></div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 custom-scroll">
                <div className="flex flex-col gap-4 max-w-sm mx-auto">
                    <div>
                        <input type="text" placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                        <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <input type="tel" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                     <div>
                        <input type="password" placeholder="Password (min. 8 characters)" value={password} onChange={e => setPassword(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>
                     <div>
                        <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                        {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                    </div>

                    <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">I am a:</p>
                        <div className="flex gap-3">
                            <button onClick={() => setRole('CLIENT')} className={`flex-1 rounded-lg h-11 text-sm font-bold transition-colors ${role === 'CLIENT' ? 'bg-primary text-white' : 'bg-white dark:bg-card-dark border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200'}`}>
                                Client
                            </button>
                             <button onClick={() => setRole('PRO')} className={`flex-1 rounded-lg h-11 text-sm font-bold transition-colors ${role === 'PRO' ? 'bg-primary text-white' : 'bg-white dark:bg-card-dark border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200'}`}>
                                Professional
                            </button>
                        </div>
                    </div>

                    {role === 'PRO' && (
                         <div>
                            <input type="text" placeholder="Business Address / Service Area" value={address} onChange={e => setAddress(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                        </div>
                    )}

                    <div className="flex items-start gap-3">
                        <input type="checkbox" id="terms" checked={agreedToTerms} onChange={e => setAgreedToTerms(e.target.checked)} className="mt-1 h-4 w-4 rounded text-primary focus:ring-primary border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-card-dark" />
                        <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-400">
                            I agree to the <a href="#" className="text-primary font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary font-bold hover:underline">Privacy Policy</a>.
                        </label>
                    </div>
                     {errors.terms && <p className="text-red-500 text-xs text-center -mt-2">{errors.terms}</p>}


                    <button onClick={handleSignUpClick} className="bg-primary w-full rounded-lg h-12 text-lg font-bold text-white mt-2">
                        Sign Up
                    </button>
                    
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <button onClick={onGoToLogin} className="font-bold text-primary">Log In</button>
                    </p>
                </div>
            </main>
        </div>
    );
};

// --- Login Screen ---
const LoginScreen: React.FC<{ onBack: () => void, onLogin: () => void, onGoToSignUp: () => void }> = ({ onBack, onLogin, onGoToSignUp }) => {
    return (
        <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                <button onClick={onBack} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined text-black dark:text-white text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="flex-1 text-lg font-bold text-center text-black dark:text-white">Log In</h2>
                <div className="w-10"></div>
            </header>
            <main className="flex-1 overflow-y-auto p-4">
                <div className="flex flex-col gap-6 max-w-sm mx-auto">
                    <input type="email" placeholder="Email Address" className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                    <input type="password" placeholder="Password" className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                    
                    <button onClick={onLogin} className="w-full rounded-lg bg-primary h-12 text-lg font-bold text-white">
                        Log In
                    </button>

                    <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <button onClick={onGoToSignUp} className="font-bold text-primary">Sign Up</button>
                    </p>
                </div>
            </main>
        </div>
    );
};

// --- Add Job Modal ---
const AddJobModal: React.FC<{ 
    onClose: () => void; 
    onPostJob: (jobData: Omit<Job, 'id'>) => void;
    categories: string[];
}> = ({ onClose, onPostJob, categories }) => {
    
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState(categories.filter(c => c !== 'All')[0] || '');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');

    const handleSubmit = () => {
        if (!title.trim() || !description.trim() || !location.trim()) {
            alert("Please fill in all fields.");
            return;
        }
        onPostJob({ title, category, description, location });
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="flex-1"></div>
            <div className="bg-background-light dark:bg-background-dark p-4 rounded-t-2xl shadow-lg" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-center mb-4 text-black dark:text-white">Post a New Job</h2>
                <div className="flex flex-col gap-4">
                    <input type="text" placeholder="Job Title (e.g., Leaky Faucet Repair)" value={title} onChange={e => setTitle(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                    <select value={category} onChange={e => setCategory(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white">
                        {categories.filter(c => c !== 'All').map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="w-full h-24 p-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white resize-none"></textarea>
                    <input type="text" placeholder="Location (e.g., Ikeja, Lagos)" value={location} onChange={e => setLocation(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white" />
                    <button onClick={handleSubmit} className="bg-primary w-full rounded-lg h-12 text-lg font-bold text-white">
                        Post Job
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Discovery Screen ---
const DiscoveryScreen: React.FC<{ workersData: (Worker & { distance?: number })[], onSelectWorker: (id: string) => void, onShowProfile: () => void, onAddJob: () => void }> = ({ workersData, onSelectWorker, onShowProfile, onAddJob }) => {
    const [selectedCategory, setSelectedCategory] = useState('Dentist');
    const [workers, setWorkers] = useState<(Worker & { distance?: number })[]>(workersData);
    const [locationStatus, setLocationStatus] = useState<'loading' | 'success' | 'denied' | 'error'>('loading');

    // Haversine formula to calculate distance
    const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
      const R = 6371; // Radius of the Earth in km
      const dLat = (lat2 - lat1) * (Math.PI / 180);
      const dLon = (lon2 - lon1) * (Math.PI / 180);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distanceInKm = R * c;
      return distanceInKm * 0.621371; // Convert km to miles
    };

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocationStatus('error');
            setWorkers(workersData);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLon = position.coords.longitude;
                
                const workersWithDistance = workersData.map(worker => ({
                    ...worker,
                    distance: getDistance(userLat, userLon, worker.latitude, worker.longitude)
                })).sort((a, b) => a.distance - b.distance);
                
                setWorkers(workersWithDistance);
                setLocationStatus('success');
            },
            () => {
                setLocationStatus('denied');
                setWorkers(workersData);
            }
        );
    }, [workersData]);

    const filteredWorkers = useMemo(() => {
        return workers.filter(worker => {
            return selectedCategory === 'All' || worker.role.includes(selectedCategory);
        });
    }, [selectedCategory, workers]);

  return (
    <div className="relative flex h-screen w-full flex-col bg-background-light">
      <header className="sticky top-0 z-20 bg-background-light/80 backdrop-blur-sm pt-safe-top">
        <div className="flex items-center p-4 justify-between">
          <button onClick={onShowProfile} className="p-2">
             <span className="material-symbols-outlined text-3xl text-gray-800">close</span>
          </button>
          <h1 className="text-gray-900 text-xl font-bold">Nearby Professionals</h1>
          <button className="p-2">
             <span className="material-symbols-outlined text-3xl text-gray-800">search</span>
          </button>
        </div>
        <div className="flex gap-2 px-4 overflow-x-auto pb-3 no-scrollbar">
            {CATEGORIES.filter(c => c !== "All").map(category => (
                 <button key={category} onClick={() => setSelectedCategory(category)} className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 transition-colors ${selectedCategory === category ? 'bg-primary-light text-primary' : 'bg-white border border-gray-200 text-gray-700'}`}>
                    <p className="text-sm font-semibold">{category}</p>
                    <span className="material-symbols-outlined !text-xl">expand_more</span>
                </button>
            ))}
        </div>
      </header>
      <main className="flex-1 overflow-y-auto custom-scroll">
        {locationStatus === 'loading' && (
            <div className="p-4 space-y-2">
                <p className="text-gray-600">Finding professionals near you...</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-primary h-1.5 rounded-full w-1/2"></div>
                </div>
            </div>
        )}
        {locationStatus !== 'loading' && (
            <div className="flex flex-col gap-3 p-4">
                {filteredWorkers.map(worker => (
                    <WorkerCard key={worker.id} worker={worker} onClick={() => onSelectWorker(worker.id)} />
                ))}
                {filteredWorkers.length === 0 && (
                    <div className="text-center py-10">
                        <p className="text-gray-500">No professionals found for this category.</p>
                    </div>
                )}
            </div>
        )}
      </main>
      <button 
        onClick={onAddJob} 
        className="absolute bottom-6 right-6 bg-primary text-white rounded-full h-14 w-14 flex items-center justify-center shadow-lg z-30 active:scale-95 transition-transform">
        <span className="material-symbols-outlined !text-3xl">add</span>
      </button>
    </div>
  );
};

// --- Messaging UI Component ---
const MessagingScreen: React.FC<{ worker: Worker, onClose: () => void }> = ({ worker, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const storedMessages = localStorage.getItem(`chat_history_${worker.id}`);
        if (storedMessages) {
            setMessages(JSON.parse(storedMessages));
        }
    }, [worker.id]);

    useEffect(() => {
        localStorage.setItem(`chat_history_${worker.id}`, JSON.stringify(messages));
    }, [messages, worker.id]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);
    
    const formatTimestamp = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleSendMessage = () => {
        if (newMessage.trim() === '') return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            text: newMessage,
            sender: 'USER',
            timestamp: Date.now(),
        };

        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setNewMessage('');

        setTimeout(() => {
            const workerReply: Message = {
                id: crypto.randomUUID(),
                text: `Hello! Thanks for reaching out to ${worker.name}. I have received your message and will get back to you shortly.`,
                sender: 'WORKER',
                timestamp: Date.now(),
            };
            setMessages(prevMessages => [...prevMessages, workerReply]);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                <button onClick={onClose} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined text-black dark:text-white text-2xl">arrow_back_ios_new</span>
                </button>
                <div className="text-center">
                    <h2 className="text-lg font-bold text-black dark:text-white">{worker.name}</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Online</p>
                </div>
                <div className="w-10"></div>
            </header>

            <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 custom-scroll">
                <div className="flex flex-col gap-4">
                    {messages
                        .sort((a, b) => a.timestamp - b.timestamp)
                        .map(message => (
                        <div key={message.id} className={`flex ${message.sender === 'USER' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-xl px-4 py-2.5 ${message.sender === 'USER' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 dark:bg-card-dark text-black dark:text-white rounded-bl-none'}`}>
                                <p className="text-sm">{message.text}</p>
                                <p className={`text-xs mt-1 ${message.sender === 'USER' ? 'text-teal-200' : 'text-gray-500 dark:text-gray-400'} text-right`}>
                                    {formatTimestamp(message.timestamp)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            
            <footer className="p-4 bg-background-light dark:bg-background-dark">
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a message..."
                        className="flex-1 rounded-full h-12 px-4 bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white"
                    />
                    <button onClick={handleSendMessage} className="bg-primary text-white rounded-full h-12 w-12 flex items-center justify-center">
                        <span className="material-symbols-outlined">send</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

// --- Booking Modal Component ---
const BookingModal: React.FC<{ worker: Worker; onClose: () => void }> = ({ worker, onClose }) => {
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');
    const [step, setStep] = useState(1);

    const toggleService = (serviceName: string) => {
        setSelectedServices(prev =>
            prev.includes(serviceName)
                ? prev.filter(s => s !== serviceName)
                : [...prev, serviceName]
        );
    };

    const handleRequestBooking = () => {
        if (selectedServices.length === 0) {
            alert('Please select at least one service.');
            return;
        }
        if (!bookingDate || !bookingTime) {
            alert('Please select a date and time.');
            return;
        }
        setStep(2); // Move to confirmation step
    };

    const handleConfirmBooking = () => {
        alert(`Booking confirmed with ${worker.name}! Your request has been sent.`);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full bg-background-light dark:bg-background-dark p-4 rounded-t-2xl shadow-lg" onClick={e => e.stopPropagation()}>
                {step === 1 && (
                    <>
                        <h2 className="text-xl font-bold text-center mb-4 text-black dark:text-white">Book Service</h2>
                        <div className="flex flex-col gap-4">
                            <div>
                                <h3 className="font-semibold mb-2 text-black dark:text-white">Select Services</h3>
                                {worker.services.map(service => (
                                    <label key={service.name} className="flex items-center gap-3 p-3 rounded-lg bg-gray-100 dark:bg-card-dark mb-2">
                                        <input type="checkbox" className="h-5 w-5 rounded text-primary focus:ring-primary border-gray-300" checked={selectedServices.includes(service.name)} onChange={() => toggleService(service.name)} />
                                        <span className="flex-1 text-black dark:text-white">{service.name}</span>
                                    </label>
                                ))}
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2 text-black dark:text-white">Select Date & Time</h3>
                                <div className="flex gap-2">
                                    <input type="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-none focus:ring-2 focus:ring-primary text-black dark:text-white" />
                                    <input type="time" value={bookingTime} onChange={e => setBookingTime(e.target.value)} className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-none focus:ring-2 focus:ring-primary text-black dark:text-white" />
                                </div>
                            </div>
                            <button onClick={handleRequestBooking} className="bg-primary w-full rounded-lg h-12 text-lg font-bold text-white mt-2">
                                Request Booking
                            </button>
                        </div>
                    </>
                )}
                {step === 2 && (
                    <div className="flex flex-col gap-4">
                        <h2 className="text-xl font-bold text-center mb-2 text-black dark:text-white">Confirm Booking</h2>
                        <div className="p-3 rounded-lg bg-gray-100 dark:bg-card-dark text-black dark:text-white">
                            <p className="mb-2"><span className="font-semibold">Worker:</span> {worker.name}</p>
                            <p className="mb-2"><span className="font-semibold">Services:</span> {selectedServices.join(', ')}</p>
                            <p><span className="font-semibold">When:</span> {new Date(bookingDate).toLocaleDateString()} at {bookingTime}</p>
                        </div>
                         <div className="flex gap-3">
                            <button onClick={() => setStep(1)} className="bg-gray-200 text-gray-800 flex-1 rounded-lg h-11 font-bold">Cancel</button>
                            <button onClick={handleConfirmBooking} className="bg-primary text-white flex-1 rounded-lg h-11 font-bold">Confirm</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Service Item Component ---
const ServiceItem: React.FC<{ service: Service }> = ({ service }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const [isTruncated, setIsTruncated] = useState(false);

    useEffect(() => {
        if (descriptionRef.current) {
            setIsTruncated(descriptionRef.current.scrollHeight > descriptionRef.current.clientHeight);
        }
    }, [service.description]);

    const getServiceIcon = (serviceName: string) => {
        const name = serviceName.toLowerCase();
        if (name.includes('tiling')) return 'grid_on';
        if (name.includes('repair') || name.includes('regrouting')) return 'build';
        if (name.includes('wiring') || name.includes('electric')) return 'bolt';
        if (name.includes('braiding') || name.includes('hair') || name.includes('wig')) return 'content_cut';
        if (name.includes('cater') || name.includes('chef')) return 'restaurant';
        if (name.includes('inverter')) return 'electrical_services';
        if (name.includes('clean') || name.includes('whitening')) return 'cleaning_services';
        if (name.includes('counseling') || name.includes('session')) return 'psychology';
        if (name.includes('leak') || name.includes('drain')) return 'water_damage';

        return 'construction'; // Default icon
    };

    return (
        <div className="rounded-lg bg-gray-100 dark:bg-card-dark p-4">
            <div className="flex items-start gap-3">
                 <span className="material-symbols-outlined text-primary mt-1">{getServiceIcon(service.name)}</span>
                 <div className="flex-1">
                    <h4 className="text-base font-semibold text-black dark:text-white">{service.name}</h4>
                    <p 
                        ref={descriptionRef}
                        className={`text-sm text-slate-600 dark:text-slate-300 mt-1 ${!isExpanded && 'line-clamp-2'}`}
                    >
                        {service.description}
                    </p>
                    {(isTruncated || isExpanded) && (
                        <button onClick={() => setIsExpanded(!isExpanded)} className="text-sm font-bold text-primary mt-1">
                            {isExpanded ? 'Show less' : 'Show more'}
                        </button>
                    )}
                 </div>
            </div>
            <p className="text-sm font-bold text-black dark:text-white mt-2 text-right">{service.price}</p>
        </div>
    );
};

// --- Review Item Component ---
const ReviewItem: React.FC<{ review: Review }> = ({ review }) => (
    <div className="flex items-start gap-3 py-4 border-b border-gray-200 dark:border-gray-700">
        <img src={review.authorAvatarUrl} alt={review.authorName} className="w-10 h-10 rounded-full object-cover"/>
        <div className="flex-1">
            <div className="flex justify-between items-center">
                <h4 className="font-bold text-black dark:text-white">{review.authorName}</h4>
                <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className={`material-symbols-outlined !text-base ${i < review.rating ? 'text-amber-400' : 'text-gray-300'}`} style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    ))}
                </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{review.comment}</p>
        </div>
    </div>
);

// --- Leave Review Modal ---
const LeaveReviewModal: React.FC<{ 
    onClose: () => void; 
    onSubmit: (rating: number, comment: string) => void;
}> = ({ onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = () => {
        if (rating === 0) {
            alert("Please select a star rating.");
            return;
        }
        onSubmit(rating, comment);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full max-w-sm bg-background-light dark:bg-background-dark p-6 rounded-2xl shadow-lg m-4" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-center mb-4 text-black dark:text-white">Leave a Review</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button 
                                key={star}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                            >
                                <span className={`material-symbols-outlined !text-4xl transition-colors ${(hoverRating || rating) >= star ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}`} style={{fontVariationSettings: "'FILL' 1"}}>
                                    star
                                </span>
                            </button>
                        ))}
                    </div>
                    <textarea 
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..." 
                        className="w-full h-28 p-4 rounded-lg bg-gray-100 dark:bg-card-dark border-gray-200 focus:ring-2 focus:ring-primary text-black dark:text-white resize-none"
                    ></textarea>
                    <button onClick={handleSubmit} className="bg-primary w-full rounded-lg h-12 text-lg font-bold text-white">
                        Submit Review
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Profile Screen ---
const ProfileScreen: React.FC<{ 
    worker: Worker, 
    onBack: () => void,
    onPostReview: (workerId: string, rating: number, comment: string) => void;
    currentUser: User;
}> = ({ worker, onBack, onPostReview, currentUser }) => {
    const [isMessaging, setIsMessaging] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [isReviewing, setIsReviewing] = useState(false);

    const reviewStats = useMemo(() => {
        const reviewCount = worker.reviews.length;
        if (reviewCount === 0) {
            return {
                averageRating: 0,
                reviewCount: 0,
                ratingBreakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
            };
        }
        const totalRating = worker.reviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = totalRating / reviewCount;
        const ratingBreakdown = worker.reviews.reduce((acc, review) => {
            const ratingKey = review.rating as keyof typeof acc;
            acc[ratingKey]++;
            return acc;
        }, { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });

        return { averageRating, reviewCount, ratingBreakdown };
    }, [worker.reviews]);
    
    if (isMessaging) {
        return <MessagingScreen worker={worker} onClose={() => setIsMessaging(false)} />;
    }

    const handleReviewSubmit = (rating: number, comment: string) => {
        onPostReview(worker.id, rating, comment);
        setIsReviewing(false);
    };

    return (
        <>
        <div className="relative min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <main className="pb-24">
                 <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                    <button onClick={onBack} className="flex size-10 items-center justify-center">
                        <span className="material-symbols-outlined text-black dark:text-white text-2xl">arrow_back_ios_new</span>
                    </button>
                    <h2 className="flex-1 text-lg font-bold text-center text-black dark:text-white">{worker.name}</h2>
                    <div className="w-10"></div>
                </header>

                <div className="flex flex-col items-center gap-4 p-4 text-center">
                    <div className="relative">
                        <img src={worker.avatarUrl} alt={worker.name} className="w-32 h-32 rounded-full object-cover"/>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 justify-center">
                           <p className="text-2xl font-bold text-black dark:text-white">{worker.name}</p>
                           {worker.verified && <span className="material-symbols-outlined text-green-500" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>}
                        </div>
                        <p className="text-base text-slate-500 dark:text-gray-400">{worker.role}</p>
                        <p className="text-sm text-slate-500 dark:text-gray-400">{worker.location}</p>
                    </div>
                    <div className="flex w-full max-w-sm gap-3">
                        <button onClick={() => setIsMessaging(true)} className="bg-gray-200 text-gray-800 flex-1 rounded-lg h-11 text-sm font-bold">Message</button>
                        <a 
                            href={`tel:${worker.phone}`}
                            className="bg-gray-200 text-gray-800 flex-1 flex items-center justify-center gap-2 rounded-lg h-11 text-sm font-bold"
                        >
                            <span className="material-symbols-outlined !text-xl">call</span>
                            <span>Call</span>
                        </a>
                    </div>
                </div>

                <div className="px-4 py-4">
                    <h3 className="text-lg font-bold text-black dark:text-white pb-2">About</h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{worker.about}</p>
                </div>

                <div className="px-4 pt-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-black dark:text-white">Reviews</h3>
                        <button onClick={() => setIsReviewing(true)} className="text-sm font-bold text-primary">Leave a Review</button>
                    </div>
                </div>
                <div className="p-4">
                    <ReviewStats rating={reviewStats.averageRating} reviewCount={reviewStats.reviewCount} ratingBreakdown={reviewStats.ratingBreakdown} />
                </div>
                <div className="px-4">
                    {worker.reviews.slice().sort((a,b) => b.timestamp - a.timestamp).map(review => (
                        <ReviewItem key={review.id} review={review} />
                    ))}
                     {worker.reviews.length === 0 && <p className="text-center text-gray-500 py-4">No reviews yet.</p>}
                </div>

                <div className="px-4 pb-2 pt-4">
                    <h3 className="text-lg font-bold text-black dark:text-white">Portfolio</h3>
                </div>
                <div className="grid grid-cols-2 gap-3 p-4">
                    {worker.portfolio.map(item => (
                        <div key={item.id} className="aspect-square rounded-lg bg-cover bg-center" style={{backgroundImage: `url(${item.imageUrl})`}}></div>
                    ))}
                     {worker.portfolio.length === 0 && <p className="text-center text-gray-500 py-4 col-span-2">No portfolio items to show.</p>}
                </div>

                <div className="px-4 pb-2 pt-4">
                    <h3 className="text-lg font-bold text-black dark:text-white">Services</h3>
                </div>
                 <div className="flex flex-col gap-3 px-4 py-2">
                    {worker.services.map(service => (
                        <ServiceItem key={service.name} service={service} />
                    ))}
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 z-10 bg-background-light/80 dark:bg-background-dark/80 p-4 backdrop-blur-sm">
                <button onClick={() => setIsBooking(true)} className="bg-primary flex w-full min-w-[84px] max-w-full items-center justify-center overflow-hidden rounded-xl h-14 px-4 text-lg font-bold text-white">
                    Book Service
                </button>
            </footer>
        </div>
        {isBooking && <BookingModal worker={worker} onClose={() => setIsBooking(false)} />}
        {isReviewing && <LeaveReviewModal onClose={() => setIsReviewing(false)} onSubmit={handleReviewSubmit} />}
        </>
    );
};

// --- Settings Screen ---
const SettingsScreen: React.FC<{
    onBack: () => void;
    onLogout: () => void;
    theme: string;
    setTheme: (theme: string) => void;
}> = ({ onBack, onLogout, theme, setTheme }) => {
    
    const ToggleSwitch: React.FC<{ isEnabled: boolean; onToggle: () => void; }> = ({ isEnabled, onToggle }) => (
        <button onClick={onToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${isEnabled ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    );

    return (
        <div className="relative min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-black dark:text-white">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                <button onClick={onBack} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h2 className="flex-1 text-lg font-bold text-center">Settings</h2>
                <div className="w-10"></div>
            </header>
            <main className="p-4 flex flex-col gap-8">
                {/* Appearance Section */}
                <div>
                    <h3 className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Appearance</h3>
                    <div className="bg-white dark:bg-card-dark rounded-lg">
                        <div className="p-4 flex justify-between items-center">
                            <span className="font-medium">Dark Mode</span>
                            <ToggleSwitch isEnabled={theme === 'dark'} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
                        </div>
                    </div>
                </div>

                 {/* Notifications Section */}
                <div>
                    <h3 className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Notifications</h3>
                    <div className="bg-white dark:bg-card-dark rounded-lg divide-y divide-gray-200 dark:divide-gray-700">
                        <div className="p-4 flex justify-between items-center">
                           <span className="font-medium">Push Notifications</span>
                           <ToggleSwitch isEnabled={true} onToggle={() => {}} />
                        </div>
                         <div className="p-4 flex justify-between items-center">
                           <span className="font-medium">Email Notifications</span>
                           <ToggleSwitch isEnabled={false} onToggle={() => {}} />
                        </div>
                    </div>
                </div>

                 {/* Account Section */}
                <div>
                    <h3 className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Account</h3>
                    <div className="bg-white dark:bg-card-dark rounded-lg divide-y divide-gray-200 dark:divide-gray-700">
                       <button className="w-full text-left p-4 flex justify-between items-center">
                           <span className="font-medium">Help & Support</span>
                           <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                       </button>
                        <button className="w-full text-left p-4 flex justify-between items-center">
                           <span className="font-medium">Privacy Policy</span>
                           <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                       </button>
                    </div>
                </div>

                <button onClick={onLogout} className="bg-gray-200 text-gray-800 w-full rounded-lg h-12 text-lg font-bold">
                    Log Out
                </button>
            </main>
        </div>
    );
};


// --- User Profile Screen ---
const UserProfileScreen: React.FC<{ user: User, setUser: (user: User) => void, onBack: () => void, onGoToSettings: () => void }> = ({ user, setUser, onBack, onGoToSettings }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<User>(user);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        setUser(formData);
        setIsEditing(false);
    };

    const handleEdit = () => {
        setFormData(user);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    return (
        <div className="relative min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 justify-between backdrop-blur-sm">
                <button onClick={onBack} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined text-black dark:text-white text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="flex-1 text-lg font-bold text-center text-black dark:text-white">My Profile</h2>
                 <button onClick={onGoToSettings} className="flex size-10 items-center justify-center">
                    <span className="material-symbols-outlined text-black dark:text-white text-2xl">settings</span>
                </button>
            </header>
            
            <main className="p-4 overflow-y-auto custom-scroll flex-1">
                <div className="flex flex-col items-center gap-4 text-center">
                    <img src={isEditing ? formData.avatarUrl : user.avatarUrl} alt={user.name} className="w-32 h-32 rounded-full object-cover"/>
                    
                    {!isEditing ? (
                        <>
                            <div>
                                <p className="text-2xl font-bold text-black dark:text-white">{user.name}</p>
                                <p className="text-base text-slate-500 dark:text-gray-400">{user.location}</p>
                            </div>
                            <button onClick={handleEdit} className="bg-gray-200 text-gray-800 flex items-center justify-center w-full max-w-sm rounded-lg h-11 text-sm font-bold">
                                Edit Profile
                            </button>
                        </>
                    ) : (
                        <div className="w-full max-w-sm flex flex-col gap-4">
                             <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-none focus:ring-2 focus:ring-primary text-black dark:text-white" />
                             <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="Location" className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-none focus:ring-2 focus:ring-primary text-black dark:text-white" />
                             <input type="text" name="avatarUrl" value={formData.avatarUrl} onChange={handleInputChange} placeholder="Avatar URL" className="w-full h-12 px-4 rounded-lg bg-gray-100 dark:bg-card-dark border-none focus:ring-2 focus:ring-primary text-black dark:text-white" />
                            <div className="flex gap-3">
                                <button onClick={handleCancel} className="bg-gray-200 text-gray-800 flex-1 rounded-lg h-11 text-sm font-bold">Cancel</button>
                                <button onClick={handleSave} className="bg-primary text-white flex-1 rounded-lg h-11 text-sm font-bold">Save Changes</button>
                            </div>
                        </div>
                    )}
                </div>

                {user.jobs && user.jobs.length > 0 && (
                    <div className="mt-8 max-w-sm mx-auto">
                        <h3 className="text-lg font-bold text-black dark:text-white pb-2 text-center">My Posted Jobs</h3>
                        <div className="flex flex-col gap-3">
                            {user.jobs.map(job => (
                                <div key={job.id} className="rounded-lg bg-white dark:bg-card-dark p-4 shadow-sm text-left">
                                    <h4 className="font-bold text-black dark:text-white">{job.title}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{job.category} - {job.location}</p>
                                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 line-clamp-2">{job.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};


// --- Main App Component ---
const App: React.FC = () => {
    const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
    const [user, setUser] = useState<User>(() => {
        const savedUser = localStorage.getItem('userProfile');
        const parsedUser = savedUser ? JSON.parse(savedUser) : DEFAULT_USER;
        if (!parsedUser.jobs) { // For users from older versions
            parsedUser.jobs = [];
        }
        return parsedUser;
    });

    const [isAddJobModalOpen, setAddJobModalOpen] = useState(false);

    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('userProfile', JSON.stringify(user));
    }, [user]);

    const [navigation, setNavigation] = useState<NavigationState>({
        currentScreen: 'WELCOME',
    });

    const navigate = (screen: ScreenName, workerId?: string) => {
        setNavigation({ currentScreen: screen, selectedWorkerId: workerId });
    };

    const handleSelectWorker = (workerId: string) => {
        navigate('PROFILE', workerId);
    };
  
    const handleBackToDiscovery = () => {
        navigate('DISCOVERY');
    };
    
    const handleBackToWelcome = () => {
        navigate('WELCOME');
    };

    const handleShowProfile = () => {
        navigate('USER_PROFILE');
    };
    
    const handleAuthSuccess = () => {
        navigate('DISCOVERY');
    };
    
    const handlePostJob = (jobData: Omit<Job, 'id'>) => {
        const newJob: Job = {
            ...jobData,
            id: crypto.randomUUID(),
        };
        setUser(prevUser => ({
            ...prevUser,
            jobs: [...(prevUser.jobs || []), newJob],
        }));
        alert("Job posted successfully!");
        setAddJobModalOpen(false);
    };

    const handlePostReview = (workerId: string, rating: number, comment: string) => {
        const newReview: Review = {
            id: crypto.randomUUID(),
            authorName: user.name,
            authorAvatarUrl: user.avatarUrl,
            rating,
            comment,
            timestamp: Date.now(),
        };

        setWorkers(prevWorkers => 
            prevWorkers.map(worker => 
                worker.id === workerId 
                    ? { ...worker, reviews: [...worker.reviews, newReview] }
                    : worker
            )
        );
    };

    const renderScreen = () => {
        switch (navigation.currentScreen) {
            case 'WELCOME':
                return <WelcomeScreen onSignUp={() => navigate('REGISTRATION')} onLogIn={() => navigate('LOGIN')} />;
            case 'REGISTRATION':
                return <RegistrationScreen onBack={handleBackToWelcome} onSignUp={handleAuthSuccess} onGoToLogin={() => navigate('LOGIN')} />;
            case 'LOGIN':
                return <LoginScreen onBack={handleBackToWelcome} onLogin={handleAuthSuccess} onGoToSignUp={() => navigate('REGISTRATION')} />;
            case 'DISCOVERY':
                return <DiscoveryScreen workersData={workers} onSelectWorker={handleSelectWorker} onShowProfile={handleShowProfile} onAddJob={() => setAddJobModalOpen(true)} />;
            case 'PROFILE':
                const worker = workers.find(w => w.id === navigation.selectedWorkerId);
                if (worker) {
                    return <ProfileScreen worker={worker} onBack={handleBackToDiscovery} onPostReview={handlePostReview} currentUser={user} />;
                }
                return <DiscoveryScreen workersData={workers} onSelectWorker={handleSelectWorker} onShowProfile={handleShowProfile} onAddJob={() => setAddJobModalOpen(true)} />; // Fallback
            case 'USER_PROFILE':
                return <UserProfileScreen user={user} setUser={setUser} onBack={handleBackToDiscovery} onGoToSettings={() => navigate('SETTINGS')} />;
            case 'SETTINGS':
                return <SettingsScreen onBack={() => navigate('USER_PROFILE')} onLogout={() => navigate('WELCOME')} theme={theme} setTheme={setTheme} />;
            default:
                return <WelcomeScreen onSignUp={() => navigate('REGISTRATION')} onLogIn={() => navigate('LOGIN')} />;
        }
    };

    return (
        <>
            {renderScreen()}
            {isAddJobModalOpen && <AddJobModal onClose={() => setAddJobModalOpen(false)} onPostJob={handlePostJob} categories={CATEGORIES} />}
        </>
    );
};

export default App;