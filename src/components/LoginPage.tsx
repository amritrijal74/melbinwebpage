import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Lock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Separator } from "./ui/separator";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
}

interface LoginPageProps {
  onNavigate: (page: string) => void;
  onLogin: (user: User) => void;
}

export function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login - in a real app, you'd verify credentials with a backend
    // For demo purposes, we'll create a user based on the email
    const mockUser: User = {
      firstName: email.split("@")[0].split(".")[0].charAt(0).toUpperCase() + 
                 email.split("@")[0].split(".")[0].slice(1),
      lastName: email.split("@")[0].split(".")[1] 
                ? email.split("@")[0].split(".")[1].charAt(0).toUpperCase() + 
                  email.split("@")[0].split(".")[1].slice(1)
                : "Student",
      email: email,
      studentId: "LG" + Math.floor(Math.random() * 100000),
    };

    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* Left Side - Visual Area */}
        <div className="hidden lg:flex flex-col gap-6 p-12 bg-[rgb(249,249,250)]">
          <div className="flex flex-col items-center justify-center flex-1 gap-6">
            {/* Top Image - Students Collaborating */}
            <div className="w-full max-w-xl rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270705317-3ef6142d306f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNvbGxhYm9yYXRpbmclMjBzdHVkeWluZ3xlbnwxfHx8fDE3NjAxMDkxODl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students collaborating and studying together"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Bottom Image - Campus Event */}
            <div className="w-full max-w-xl rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1613687969216-40c7b718c025?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjBldmVudCUyMGNvbGxlZ2V8ZW58MXx8fHwxNzYwMTA5MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Campus event with students"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="text-center max-w-xl">
              <h2 className="mb-2">Connect. Engage. Grow.</h2>
              <p className="text-muted-foreground">
                Join LaGuardiaHub to discover student clubs, attend exciting events, and build lasting connections with your campus community.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Area */}
        <div className="flex items-center justify-center p-4 lg:p-12">
          <Card className="w-full max-w-md p-8">
            <div className="flex flex-col items-center mb-8">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Lock className="size-10 text-primary" />
              </div>
              <h1 className="mb-2">Welcome to LaGuardiaHub</h1>
              <p className="text-muted-foreground text-center">
                Sign in to access student clubs and events
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@laguardia.edu"
                  className="bg-input-background"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="bg-input-background"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="size-4 rounded border-border"
                  />
                  <Label htmlFor="remember" className="cursor-pointer">
                    Remember me
                  </Label>
                </div>
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => onNavigate("forgot-password")}
                >
                  Forgot password?
                </button>
              </div>

              <Button type="submit" className="w-full">
                Sign In
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-card px-2 text-muted-foreground">OR</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full gap-3"
                onClick={() => {
                  // Non-functional - for display only
                  console.log("Google sign-in clicked (display only)");
                }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-muted-foreground text-center">
                Don't have an account?{" "}
                <button
                  className="text-primary hover:underline"
                  onClick={() => onNavigate("create-account")}
                >
                  Create Account
                </button>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-muted-foreground text-center">
                Need help? Contact{" "}
                <a href="mailto:support@laguardia.edu" className="text-primary hover:underline">
                  support@laguardia.edu
                </a>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
