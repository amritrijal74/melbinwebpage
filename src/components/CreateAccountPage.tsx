import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Alert, AlertDescription } from "./ui/alert";
import {
  ArrowLeft,
  UserPlus,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
}

interface CreateAccountPageProps {
  onNavigate: (page: string) => void;
  onCreateAccount: (user: User) => void;
}

export function CreateAccountPage({
  onNavigate,
  onCreateAccount,
}: CreateAccountPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    studentId: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>(
    {},
  );

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    }

    if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms =
        "You must agree to the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Create user object and log them in
      const newUser: User = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        studentId: formData.studentId,
      };
      
      onCreateAccount(newUser);
    }
  };

  const handleInputChange = (
    field: string,
    value: string | boolean,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const passwordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/))
      strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    return strength;
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength === 0) return "bg-gray-300";
    if (strength === 1) return "bg-red-500";
    if (strength === 2) return "bg-orange-500";
    if (strength === 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = (strength: number) => {
    if (strength === 0) return "";
    if (strength === 1) return "Weak";
    if (strength === 2) return "Fair";
    if (strength === 3) return "Good";
    return "Strong";
  };

  const strength = passwordStrength(formData.password);

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-8 bg-muted/30">
      <Card className="w-full max-w-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-primary/10 rounded-full mb-4">
            <UserPlus className="size-10 text-primary" />
          </div>
          <h1 className="mb-2">Create Your Account</h1>
          <p className="text-muted-foreground text-center">
            Join LaGuardiaHub to connect with clubs and events
          </p>
        </div>

        {Object.keys(errors).length > 0 && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="size-4" />
            <AlertDescription>
              Please fix the errors below to continue
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="John"
                  className="bg-input-background"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange(
                      "firstName",
                      e.target.value,
                    )
                  }
                />
                {errors.firstName && (
                  <p className="text-destructive">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Doe"
                  className="bg-input-background"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange(
                      "lastName",
                      e.target.value,
                    )
                  }
                />
                {errors.lastName && (
                  <p className="text-destructive">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div>
            <h3 className="mb-4">Account Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@live.lagcc.cuny.edu"
                  className="bg-input-background"
                  value={formData.email}
                  onChange={(e) =>
                    handleInputChange("email", e.target.value)
                  }
                />
                {errors.email && (
                  <p className="text-destructive">
                    {errors.email}
                  </p>
                )}
                <p className="text-muted-foreground">
                  Use your LaGuardia College email address
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentId">EMPLID *</Label>
                <Input
                  id="studentId"
                  type="text"
                  placeholder="Enter your EMPLID"
                  className="bg-input-background"
                  value={formData.studentId}
                  onChange={(e) =>
                    handleInputChange("emplid", e.target.value)
                  }
                />
                {errors.studentId && (
                  <p className="text-destructive">
                    {errors.studentId}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Password Section */}
          <div>
            <h3 className="mb-4">Security</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="bg-input-background pr-10"
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange(
                        "password",
                        e.target.value,
                      )
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-destructive">
                    {errors.password}
                  </p>
                )}
                {formData.password && (
                  <div className="space-y-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            level <= strength
                              ? getPasswordStrengthColor(
                                  strength,
                                )
                              : "bg-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    {strength > 0 && (
                      <p className="text-muted-foreground">
                        Password strength:{" "}
                        {getPasswordStrengthText(strength)}
                      </p>
                    )}
                  </div>
                )}
                <p className="text-muted-foreground">
                  Must be at least 8 characters with letters,
                  numbers, and symbols
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                  Confirm Password *
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    placeholder="Re-enter your password"
                    className="bg-input-background pr-10"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange(
                        "confirmPassword",
                        e.target.value,
                      )
                    }
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword,
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-destructive">
                    {errors.confirmPassword}
                  </p>
                )}
                {formData.confirmPassword &&
                  formData.password ===
                    formData.confirmPassword && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle2 className="size-4" />
                      <span>Passwords match</span>
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={formData.agreeToTerms}
                onCheckedChange={(checked) =>
                  handleInputChange(
                    "agreeToTerms",
                    checked as boolean,
                  )
                }
              />
              <Label
                htmlFor="terms"
                className="cursor-pointer leading-normal"
              >
                I agree to the{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  Terms of Service
                </button>{" "}
                and{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={(e) => e.preventDefault()}
                >
                  Privacy Policy
                </button>
              </Label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-destructive ml-8">
                {errors.agreeToTerms}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-muted-foreground text-center mb-4">
            Already have an account?{" "}
            <button
              onClick={() => onNavigate("login")}
              className="text-primary hover:underline"
            >
              Sign In
            </button>
          </p>
          <button
            onClick={() => onNavigate("login")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mx-auto"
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