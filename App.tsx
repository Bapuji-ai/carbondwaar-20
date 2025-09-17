import React, { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingHeader } from './components/LandingHeader';
import { DashboardHeader } from './components/DashboardHeader';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Chatbot } from './components/Chatbot';
import { LoginPage } from './pages/LoginPage';
import { WelcomePage } from './pages/WelcomePage';
import { AuthPage } from './pages/AuthPage';
import { BuyerAuthPage } from './pages/BuyerAuthPage';
import { BuyerRegistrationPage } from './pages/BuyerRegistrationPage';
import { SellerAuthPage } from './pages/SellerAuthPage';
import { SellerRegistrationPage } from './pages/SellerRegistrationPage';
import { IndividualAuthPage } from './pages/IndividualAuthPage';
import { IndividualRegistrationPage } from './pages/IndividualRegistrationPage';
import { EmailVerificationPage } from './pages/EmailVerificationPage';
import { Web3GuideModal } from './components/common/Web3GuideModal';
import { DASHBOARD_METADATA, MOCK_NOTIFICATIONS_DATA } from './constants';
import type { DashboardView, Theme, BuyerProject, AppNotification } from './types';
import { SecurityCenterPage } from './pages/SecurityCenterPage';
import { AdminAuthPage } from './pages/AdminAuthPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { BuyerProfilePage } from './pages/BuyerProfilePage';
import { SellerProfilePage } from './pages/SellerProfilePage';
import { IndividualProfilePage } from './pages/IndividualProfilePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { VerifierAuthPage } from './pages/VerifierAuthPage';
import { VerifierDashboardPage } from './pages/VerifierDashboardPage';


type Page = 'auth' | 'landing' | 'login' | 'welcome' | 'dashboard' | 'buyer-auth' | 'buyer-registration' | 'seller-auth' | 'seller-registration' | 'individual-auth' | 'individual-registration' | 'security-center' | 'admin-auth' | 'admin-dashboard' | 'buyer-profile' | 'seller-profile' | 'individual-profile' | 'email-verification' | 'checkout' | 'verifier-auth' | 'verifier-dashboard';

const App: React.FC = () => {
    const [page, setPage] = useState<Page>('auth');
    const [activeDashboard, setActiveDashboard] = useState<DashboardView>('buyer');
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [adminViewAs, setAdminViewAs] = useState<DashboardView | null>(null);
    const [userTypeForVerification, setUserTypeForVerification] = useState<DashboardView | null>(null);
    const [justVerifiedUserType, setJustVerifiedUserType] = useState<DashboardView | null>(null);
    const [theme, setTheme] = useState<Theme>('light');
    const [projectForCheckout, setProjectForCheckout] = useState<BuyerProject | null>(null);
    const [notifications, setNotifications] = useState<AppNotification[]>(MOCK_NOTIFICATIONS_DATA);


    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleAuthProceed = () => {
        setPage('landing');
    };

    const handleLoginInitiation = (dashboard: DashboardView) => {
        setActiveDashboard(dashboard);
        setJustVerifiedUserType(null);
        if (dashboard === 'marketplace') {
            setPage('dashboard');
            return;
        }
        if (dashboard === 'buyer') {
            setPage('buyer-auth');
        } else if (dashboard === 'seller') {
            setPage('seller-auth');
        } else if (dashboard === 'individual') {
            setPage('individual-auth');
        } else if (dashboard === 'admin') {
            setPage('admin-auth');
        } else if (dashboard === 'verifier') {
            setPage('verifier-auth');
        } else {
            setPage('login');
        }
    };
    
    const handleLoginSubmit = () => {
        if (activeDashboard === 'admin') {
            setPage('admin-dashboard');
        } else if (activeDashboard === 'verifier') {
            setPage('verifier-dashboard');
        }
        else {
            setPage('welcome');
        }
    };
    
    const handleWelcomeComplete = () => {
        setPage('dashboard');
    };

    const handleLogout = () => {
        localStorage.removeItem('rememberedUser');
        setAdminViewAs(null);
        setJustVerifiedUserType(null);
        setPage('landing');
    };
    
    const handleNavigateToRegistration = (userType: 'buyer' | 'seller' | 'individual') => {
        setPage(`${userType}-registration`);
    };

    const handleRegistrationSubmit = (userType: 'buyer' | 'seller' | 'individual') => {
        setUserTypeForVerification(userType);
        setPage('email-verification');
    };

    const handleEmailVerificationComplete = () => {
        setJustVerifiedUserType(userTypeForVerification);
        switch (userTypeForVerification) {
            case 'buyer': setPage('buyer-auth'); break;
            case 'seller': setPage('seller-auth'); break;
            case 'individual': setPage('individual-auth'); break;
        }
        setUserTypeForVerification(null);
    };
    
    const handleNavigateToSecurity = () => {
        setPage('security-center');
    };
    
    const handleNavigateToProfile = () => {
        switch(activeDashboard) {
            case 'buyer': setPage('buyer-profile'); break;
            case 'seller': setPage('seller-profile'); break;
            case 'individual': setPage('individual-profile'); break;
            default: break; // No profile page for cbam, admin, or marketplace
        }
    };
    
    const handleAdminViewAs = (view: DashboardView) => {
        setActiveDashboard(view);
        setAdminViewAs(view);
        setPage('dashboard');
    };
    
    const handleReturnToAdmin = () => {
        setActiveDashboard('admin');
        setAdminViewAs(null);
        setPage('admin-dashboard');
    };

    const handlePurchaseInitiation = (project: BuyerProject) => {
        setProjectForCheckout(project);
        setPage('checkout');
    };

    const addNotification = (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
        const newNotification: AppNotification = {
            ...notification,
            id: `n${Date.now()}`,
            timestamp: Date.now(),
            read: false,
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const handleDismissNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const handleMarkNotificationAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const handleMarkAllNotificationsAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const renderContent = () => {
        switch (page) {
            case 'auth':
                return <AuthPage onProceed={handleAuthProceed} />;
            case 'landing':
                return <LandingPage onLogin={handleLoginInitiation} />;
            case 'login':
                return <LoginPage 
                          loginType={activeDashboard} 
                          onLoginSubmit={handleLoginSubmit} 
                          onBack={handleLogout} 
                        />;
            case 'buyer-auth':
                return <BuyerAuthPage
                          onLoginSubmit={handleLoginSubmit}
                          onRegisterClick={() => handleNavigateToRegistration('buyer')}
                          onBack={handleLogout}
                          justVerifiedUserType={justVerifiedUserType}
                        />;
            case 'buyer-registration':
                return <BuyerRegistrationPage
                          onRegistrationComplete={() => handleRegistrationSubmit('buyer')}
                          onBack={() => setPage('buyer-auth')}
                        />;
            case 'seller-auth':
                return <SellerAuthPage
                          onLoginSubmit={handleLoginSubmit}
                          onRegisterClick={() => handleNavigateToRegistration('seller')}
                          onBack={handleLogout}
                          justVerifiedUserType={justVerifiedUserType}
                        />;
            case 'seller-registration':
                return <SellerRegistrationPage
                          onRegistrationComplete={() => handleRegistrationSubmit('seller')}
                          onBack={() => setPage('seller-auth')}
                        />;
            case 'individual-auth':
                return <IndividualAuthPage
                            onLoginSubmit={handleLoginSubmit}
                            onRegisterClick={() => handleNavigateToRegistration('individual')}
                            onBack={handleLogout}
                            justVerifiedUserType={justVerifiedUserType}
                        />;
            case 'individual-registration':
                return <IndividualRegistrationPage
                            onRegistrationComplete={() => handleRegistrationSubmit('individual')}
                            onBack={() => setPage('individual-auth')}
                        />;
             case 'email-verification':
                return <EmailVerificationPage 
                            userType={userTypeForVerification}
                            onProceed={handleEmailVerificationComplete}
                        />;
            case 'welcome':
                return <WelcomePage 
                          userType={activeDashboard} 
                          onWelcomeComplete={handleWelcomeComplete} 
                        />;
            case 'dashboard':
                return <DashboardPage activeDashboard={activeDashboard} onPurchase={handlePurchaseInitiation} addNotification={addNotification} />;
            case 'security-center':
                return <SecurityCenterPage onBack={() => setPage('dashboard')} />;
            case 'buyer-profile':
                return <BuyerProfilePage onBack={() => setPage('dashboard')} />;
            case 'seller-profile':
                return <SellerProfilePage onBack={() => setPage('dashboard')} />;
            case 'individual-profile':
                return <IndividualProfilePage onBack={() => setPage('dashboard')} />;
            case 'admin-auth':
                return <AdminAuthPage onLoginSubmit={handleLoginSubmit} onBack={handleLogout} />;
            case 'admin-dashboard':
                return <AdminDashboardPage onAdminViewAs={handleAdminViewAs} addNotification={addNotification} />;
            case 'verifier-auth':
                return <VerifierAuthPage onLoginSubmit={handleLoginSubmit} onBack={handleLogout} />;
            case 'verifier-dashboard':
                return <VerifierDashboardPage addNotification={addNotification} />;
             case 'checkout':
                return <CheckoutPage
                            project={projectForCheckout}
                            onBack={() => setPage('dashboard')}
                            onPurchaseComplete={() => {
                                // In a real app, you might show a success message on the dashboard
                                setPage('dashboard');
                            }}
                        />;
            default:
                return <LandingPage onLogin={handleLoginInitiation} />;
        }
    };
    
    if (page === 'checkout') {
        return (
             <div className="min-h-screen font-sans bg-gray-50 dark:bg-slate-900">
                {renderContent()}
            </div>
        )
    }

    const isProfilePage = page.endsWith('-profile');
    const isDashboardPage = ['dashboard', 'security-center', 'verifier-dashboard'].includes(page) || isProfilePage;
    const showDashboardHeader = isDashboardPage;
    const showLandingHeader = page === 'landing';
    const showFooter = page === 'landing';
    const showChatbot = page === 'landing' || page === 'dashboard';
    const constrainedWidthPages: Page[] = ['dashboard', 'security-center', 'buyer-profile', 'seller-profile', 'individual-profile', 'verifier-dashboard'];
    const mainContainerClasses = constrainedWidthPages.includes(page)
        ? 'p-4 md:p-8 max-w-7xl mx-auto w-full'
        : '';

    return (
        <div className={`min-h-screen font-sans ${page === 'admin-dashboard' ? 'flex' : ''}`}>
            {page === 'admin-dashboard' ? (
                renderContent()
            ) : (
                <>
                    {adminViewAs && (
                        <div className="sticky top-0 z-[60] bg-yellow-400 text-black p-2 text-center font-semibold flex justify-center items-center gap-4 shadow-lg">
                            <i className="fa-solid fa-user-secret"></i>
                            <span>You are viewing as a <strong>{DASHBOARD_METADATA[adminViewAs].title}</strong>.</span>
                            <button onClick={handleReturnToAdmin} className="ml-4 bg-black text-white px-3 py-1 rounded-md text-sm hover:bg-gray-800 transition-colors">
                                Return to Admin Panel
                            </button>
                        </div>
                    )}
                    
                    {showDashboardHeader && (
                        <DashboardHeader 
                            activeDashboard={activeDashboard} 
                            setActiveDashboard={setActiveDashboard}
                            onLogout={handleLogout}
                            onNavigateToSecurity={handleNavigateToSecurity}
                            onNavigateToProfile={handleNavigateToProfile}
                            theme={theme}
                            toggleTheme={toggleTheme}
                            notifications={notifications}
                            onDismissNotification={handleDismissNotification}
                            onMarkNotificationAsRead={handleMarkNotificationAsRead}
                            onMarkAllNotificationsAsRead={handleMarkAllNotificationsAsRead}
                        />
                    )}
                    {showLandingHeader && <LandingHeader onLogin={handleLoginInitiation} theme={theme} toggleTheme={toggleTheme} />}
                    
                    <main className={`relative ${mainContainerClasses}`}>
                        {renderContent()}
                    </main>

                    {showFooter && <Footer />}
                    <ScrollToTopButton />
                    {showChatbot && (
                        <>
                            <div className="fixed bottom-28 right-7 z-[60]">
                                <button 
                                    onClick={() => setIsGuideOpen(true)}
                                    className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-blue-700 transition-all hover:scale-110 active:scale-95"
                                    aria-label="Open Web3 Guide"
                                    title="Web3 Guide"
                                >
                                    <i className="fa-solid fa-book-open"></i>
                                </button>
                            </div>
                            <div className="fixed bottom-6 right-6 z-[60]"><Chatbot /></div>
                        </>
                    )}
                </>
            )}

            <Web3GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
        </div>
    );
};

export default App;
