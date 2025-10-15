import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { ArrowLeft, KeyRound, Mail, CheckCircle2 } from "lucide-react";

interface ForgotPasswordPageProps {
  onNavigate: (page: string) => void;
}

export function ForgotPasswordPage({ onNavigate }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 bg-muted/30">
      <Card className="w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <KeyRound className="size-10 text-primary" />
          </div>
          <h1 className="mb-2">Reset Password</h1>
          <p className="text-muted-foreground text-center">
            {isSubmitted
              ? "Check your email for reset instructions"
              : "Enter your email to receive password reset instructions"}
          </p>
        </div>

        {isSubmitted ? (
          <div className="space-y-6">
            <Alert className="border-green-500/50 bg-green-500/10">
              <CheckCircle2 className="size-4 text-green-500" />
              <AlertDescription className="text-green-700 dark:text-green-300">
                We've sent a password reset link to <strong>{email}</strong>. Please check your
                inbox and follow the instructions.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                <h3>Didn't receive the email?</h3>
                <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
                  <li>Check your spam or junk folder</li>
                  <li>Make sure you entered the correct email</li>
                  <li>Wait a few minutes and check again</li>
                </ul>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsSubmitted(false)}
              >
                <Mail className="size-4 mr-2" />
                Resend Email
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email Address</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="student@laguardia.edu"
                className="bg-input-background"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <p className="text-muted-foreground">
                Enter the email associated with your LaGuardiaHub account
              </p>
            </div>

            <Button type="submit" className="w-full">
              Send Reset Link
            </Button>
          </form>
        )}

        <div className="mt-6 pt-6 border-t border-border">
          <button
            onClick={() => onNavigate("login")}
            className="flex items-center gap-2 text-primary hover:underline mx-auto"
          >
            <ArrowLeft className="size-4" />
            Back to Sign In
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-muted-foreground text-center">
            Need help? Contact{" "}
            <a
              href="mailto:support@laguardia.edu"
              className="text-primary hover:underline"
            >
              support@laguardia.edu
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
}