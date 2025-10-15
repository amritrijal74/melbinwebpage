import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { ClubsPage } from "./components/ClubsPage";
import { EventsPage } from "./components/EventsPage";
import { ProfilePage } from "./components/ProfilePage";
import { AdminPanelPage } from "./components/AdminPanelPage";
import { LoginPage } from "./components/LoginPage";
import { ClubDetailsPage } from "./components/ClubDetailsPage";
import { EventDetailsPage } from "./components/EventDetailsPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { CreateAccountPage } from "./components/CreateAccountPage";
import { AnnouncementCommentsPage } from "./components/AnnouncementCommentsPage";
import { UserProfilePage } from "./components/UserProfilePage";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [previousPage, setPreviousPage] = useState<string>("home");
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Handle page redirects based on authentication state
  useEffect(() => {
    // If user is not logged in and trying to access protected pages
    if (!currentUser && currentPage !== "login" && currentPage !== "create-account" && currentPage !== "forgot-password") {
      setCurrentPage("login");
    }
    
    // If user is logged in and trying to access auth pages
    if (currentUser && (currentPage === "login" || currentPage === "create-account" || currentPage === "forgot-password")) {
      setCurrentPage("home");
    }
  }, [currentUser, currentPage]);

  const handleViewClubDetails = (clubId: string) => {
    setSelectedClubId(clubId);
    setCurrentPage("club-details");
  };

  const handleBackToClubs = () => {
    setSelectedClubId(null);
    setCurrentPage("clubs");
  };

  const handleViewAnnouncement = (announcementId: string, clubId: string) => {
    setSelectedAnnouncementId(announcementId);
    setSelectedClubId(clubId);
    setCurrentPage("announcement-comments");
  };

  const handleBackToClubDetails = () => {
    setSelectedAnnouncementId(null);
    setCurrentPage("club-details");
  };

  const handleViewUserProfile = (userId: string) => {
    setPreviousPage(currentPage);
    setSelectedUserId(userId);
    setCurrentPage("user-profile");
  };

  const handleBackFromUserProfile = () => {
    setSelectedUserId(null);
    setCurrentPage(previousPage);
  };

  const handleViewEventDetails = (eventId: string) => {
    setSelectedEventId(eventId);
    setCurrentPage("event-details");
  };

  const handleBackToEvents = () => {
    setSelectedEventId(null);
    setCurrentPage("events");
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage("home");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("login");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onViewDetails={handleViewEventDetails} currentUser={currentUser} onNavigate={setCurrentPage} />;
      case "clubs":
        return <ClubsPage onViewDetails={handleViewClubDetails} />;
      case "club-details":
        return selectedClubId ? (
          <ClubDetailsPage 
            clubId={selectedClubId} 
            onBack={handleBackToClubs}
            onViewAnnouncement={handleViewAnnouncement}
            onViewUserProfile={handleViewUserProfile}
          />
        ) : (
          <ClubsPage onViewDetails={handleViewClubDetails} />
        );
      case "announcement-comments":
        return selectedAnnouncementId && selectedClubId ? (
          <AnnouncementCommentsPage 
            announcementId={selectedAnnouncementId}
            clubId={selectedClubId}
            onBack={handleBackToClubDetails}
            onViewUserProfile={handleViewUserProfile}
          />
        ) : (
          <ClubsPage onViewDetails={handleViewClubDetails} />
        );
      case "events":
        return <EventsPage onViewDetails={handleViewEventDetails} />;
      case "event-details":
        return selectedEventId ? (
          <EventDetailsPage eventId={selectedEventId} onBack={handleBackToEvents} />
        ) : (
          <EventsPage onViewDetails={handleViewEventDetails} />
        );
      case "profile":
        return <ProfilePage currentUser={currentUser} />;
      case "admin":
        return <AdminPanelPage />;
      case "login":
        return <LoginPage onNavigate={setCurrentPage} onLogin={handleLogin} />;
      case "forgot-password":
        return <ForgotPasswordPage onNavigate={setCurrentPage} />;
      case "create-account":
        return <CreateAccountPage onNavigate={setCurrentPage} onCreateAccount={handleLogin} />;
      case "notifications":
        return <NotificationsPage />;
      case "user-profile":
        return selectedUserId ? (
          <UserProfilePage userId={selectedUserId} onBack={handleBackFromUserProfile} />
        ) : (
          <HomePage onViewDetails={handleViewEventDetails} currentUser={currentUser} onNavigate={setCurrentPage} />
        );
      default:
        return <HomePage onViewDetails={handleViewEventDetails} currentUser={currentUser} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-transparent">
      {/* Show navigation only when user is logged in */}
      {currentUser && (
        <Navigation
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          currentUser={currentUser}
          onLogout={handleLogout}
          onViewClubDetails={handleViewClubDetails}
        />
      )}
      <main className="flex-1 py-6 sm:py-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
