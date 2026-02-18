import React, { useState } from 'react';
import { Eye, EyeOff, ChevronLeft, Mail, Phone, Lock, User, Building2, CreditCard, Loader2 } from 'lucide-react';
import { MobileShell, MobileHeader } from '@/components/MobileShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import kiatakeLogo from '@/assets/kiatake-logo.svg';
import { cn } from '@/lib/utils';
import { useAuth, AccountType } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

interface AuthScreensProps {
  userType: 'landlord' | 'tenant' | 'manager';
  onBack: () => void;
  onAuthSuccess: () => void;
}

type AuthView = 'login' | 'signup' | 'forgot-password';

// Validation schemas
const emailSchema = z.string().email('Please enter a valid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');
const nameSchema = z.string().min(2, 'Name must be at least 2 characters');

export const AuthScreens: React.FC<AuthScreensProps> = ({ userType, onBack, onAuthSuccess }) => {
  const [view, setView] = useState<AuthView>('signup');
  const [showPassword, setShowPassword] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { signUp, signIn, resetPassword } = useAuth();
  const { toast } = useToast();

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    bankName: '',
    accountNumber: '',
    inviteCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const userTypeLabels = {
    landlord: 'Landlord',
    tenant: 'Tenant',
    manager: 'Property Manager',
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else {
      const result = nameSchema.safeParse(formData.firstName);
      if (!result.success) newErrors.firstName = result.error.errors[0].message;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    const emailResult = emailSchema.safeParse(formData.email);
    if (!emailResult.success) {
      newErrors.email = emailResult.error.errors[0].message;
    }

    const passwordResult = passwordSchema.safeParse(formData.password);
    if (!passwordResult.success) {
      newErrors.password = passwordResult.error.errors[0].message;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateLogin = () => {
    const newErrors: Record<string, string> = {};

    const emailResult = emailSchema.safeParse(formData.email);
    if (!emailResult.success) {
      newErrors.email = emailResult.error.errors[0].message;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (signupStep === 1) {
      if (validateStep1()) {
        setSignupStep(2);
      }
      return;
    }

    if (signupStep === 2) {
      // For tenants without bank info, proceed to completion
      if (userType === 'tenant') {
        setIsSubmitting(true);
        const result = await signUp(
          formData.email,
          formData.password,
          userType as AccountType,
          `${formData.firstName} ${formData.lastName}`,
          formData.phone
        );

        setIsSubmitting(false);

        if (result.error) {
          toast({
            title: 'Sign up failed',
            description: result.error,
            variant: 'destructive',
          });
        } else {
          toast({
            title: 'Account created!',
            description: 'Welcome to Kiatake. Your account has been created successfully.',
          });
          onAuthSuccess();
        }
        return;
      }

      // For landlord/manager, proceed to bank details
      setSignupStep(3);
      return;
    }

    // Final step - complete registration
    setIsSubmitting(true);
    const result = await signUp(
      formData.email,
      formData.password,
      userType as AccountType,
      `${formData.firstName} ${formData.lastName}`,
      formData.phone,
      formData.bankName,
      formData.accountNumber
    );

    setIsSubmitting(false);

    if (result.error) {
      toast({
        title: 'Sign up failed',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Account created!',
        description: 'Welcome to Kiatake. Your account has been created successfully.',
      });
      onAuthSuccess();
    }
  };

  const handleLogin = async () => {
    if (!validateLogin()) return;

    setIsSubmitting(true);
    const result = await signIn(formData.email, formData.password);
    setIsSubmitting(false);

    if (result.error) {
      toast({
        title: 'Login failed',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Welcome back!',
        description: 'You have logged in successfully.',
      });
      onAuthSuccess();
    }
  };

  const handleForgotPassword = async () => {
    const emailResult = emailSchema.safeParse(formData.email);
    if (!emailResult.success) {
      setErrors({ email: emailResult.error.errors[0].message });
      return;
    }

    setIsSubmitting(true);
    const result = await resetPassword(formData.email);
    setIsSubmitting(false);

    if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Reset email sent',
        description: 'Check your email for password reset instructions.',
      });
      setView('login');
    }
  };

  // Login View
  if (view === 'login') {
    return (
      <MobileShell>
        <MobileHeader variant="transparent">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ChevronLeft size={24} />
          </Button>
          <div />
        </MobileHeader>

        <div className="px-5 py-6 flex-1">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 gradient-primary rounded-2xl p-3 shadow-elevated">
              <img src={kiatakeLogo} alt="Kiatake" className="w-full h-full" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-foreground text-center mb-1">Welcome Back</h1>
          <p className="text-muted-foreground text-center mb-8">
            Log in to your {userTypeLabels[userType]} account
          </p>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="email"
                  placeholder="Email Address"
                  className={cn("pl-11 h-12 rounded-xl", errors.email && "border-destructive")}
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  className={cn("pl-11 pr-11 h-12 rounded-xl", errors.password && "border-destructive")}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-destructive text-sm mt-1">{errors.password}</p>}
            </div>

            <div className="text-right">
              <button 
                onClick={() => setView('forgot-password')}
                className="text-sm text-primary font-medium hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <Button size="xl" className="w-full" onClick={handleLogin} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Log In'
              )}
            </Button>
          </div>

          {/* Sign up link */}
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Don't have an account?{' '}
            <button onClick={() => setView('signup')} className="text-primary font-semibold hover:underline">
              Sign Up
            </button>
          </p>
        </div>
      </MobileShell>
    );
  }

  // Forgot Password View
  if (view === 'forgot-password') {
    return (
      <MobileShell>
        <MobileHeader variant="transparent">
          <Button variant="ghost" size="icon" onClick={() => setView('login')}>
            <ChevronLeft size={24} />
          </Button>
          <div />
        </MobileHeader>

        <div className="px-5 py-6 flex-1">
          <h1 className="text-2xl font-bold text-foreground mb-2">Forgot Password</h1>
          <p className="text-muted-foreground mb-8">
            Enter your email and we'll send you a link to reset your password.
          </p>

          <div className="space-y-4">
            <div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="email"
                  placeholder="Email Address"
                  className={cn("pl-11 h-12 rounded-xl", errors.email && "border-destructive")}
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
            </div>

            <Button size="xl" className="w-full" onClick={handleForgotPassword} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Reset Link'
              )}
            </Button>
          </div>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            Remember your password?{' '}
            <button onClick={() => setView('login')} className="text-primary font-semibold hover:underline">
              Log In
            </button>
          </p>
        </div>
      </MobileShell>
    );
  }

  // Signup View - Multi-step
  const totalSteps = userType === 'tenant' ? 2 : 3;

  return (
    <MobileShell>
      <MobileHeader variant="transparent">
        <Button variant="ghost" size="icon" onClick={signupStep > 1 ? () => setSignupStep(signupStep - 1) : onBack}>
          <ChevronLeft size={24} />
        </Button>
        <span className="text-sm text-muted-foreground">Step {signupStep} of {totalSteps}</span>
      </MobileHeader>

      <div className="px-5 py-4 flex-1 overflow-y-auto">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-6">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full flex-1 transition-colors",
                i + 1 <= signupStep ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>

        {signupStep === 1 && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-1">Personal Details</h1>
            <p className="text-muted-foreground mb-6">
              Create your {userTypeLabels[userType]} account
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      placeholder="First Name"
                      className={cn("pl-10 h-12 rounded-xl", errors.firstName && "border-destructive")}
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                    />
                  </div>
                  {errors.firstName && <p className="text-destructive text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <Input
                    placeholder="Last Name"
                    className={cn("h-12 rounded-xl", errors.lastName && "border-destructive")}
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                  />
                  {errors.lastName && <p className="text-destructive text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    className={cn("pl-11 h-12 rounded-xl", errors.email && "border-destructive")}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="tel"
                  placeholder="Phone Number (optional)"
                  className="pl-11 h-12 rounded-xl"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className={cn("pl-11 pr-11 h-12 rounded-xl", errors.password && "border-destructive")}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && <p className="text-destructive text-sm mt-1">{errors.password}</p>}
              </div>

              <div>
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  className={cn("h-12 rounded-xl", errors.confirmPassword && "border-destructive")}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                />
                {errors.confirmPassword && <p className="text-destructive text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>
          </>
        )}

        {signupStep === 2 && userType === 'tenant' && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-1">Property Details</h1>
            <p className="text-muted-foreground mb-6">
              Enter your landlord's invite code (optional)
            </p>

            <div className="space-y-4">
              <Input
                placeholder="Invite Code (from your landlord)"
                className="h-12 rounded-xl"
                value={formData.inviteCode}
                onChange={(e) => handleInputChange('inviteCode', e.target.value)}
              />

              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  Don't have an invite code? No problem! You can skip this step and your landlord can add you later.
                </p>
              </div>
            </div>
          </>
        )}

        {signupStep === 2 && userType !== 'tenant' && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-1">Bank Details</h1>
            <p className="text-muted-foreground mb-6">
              Where should tenants pay your rent?
            </p>

            <div className="space-y-4">
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder="Bank Name"
                  className="pl-11 h-12 rounded-xl"
                  value={formData.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                />
              </div>

              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder="Account Number"
                  className="pl-11 h-12 rounded-xl"
                  value={formData.accountNumber}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                />
              </div>

              <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
                <p className="text-sm text-warning-foreground">
                  <strong>Note:</strong> Bank details are optional but recommended for receiving payments.
                </p>
              </div>
            </div>
          </>
        )}

        {signupStep === 3 && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-1">Almost Done!</h1>
            <p className="text-muted-foreground mb-6">
              Review your details and complete registration
            </p>

            <div className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-medium text-foreground mb-3">Account Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span className="text-foreground">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="text-foreground">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Type</span>
                    <span className="text-foreground">{userTypeLabels[userType]}</span>
                  </div>
                  {formData.bankName && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="text-foreground">{formData.bankName}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
                <p className="text-sm text-primary">
                  By creating an account, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer Button */}
      <div className="px-5 pb-6 pt-4 border-t border-border bg-background">
        <Button 
          size="xl" 
          className="w-full"
          onClick={handleSignup}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : signupStep === totalSteps ? (
            'Complete Registration'
          ) : (
            'Continue'
          )}
        </Button>

        {signupStep === 1 && (
          <p className="text-center mt-4 text-sm text-muted-foreground">
            Already have an account?{' '}
            <button onClick={() => setView('login')} className="text-primary font-semibold hover:underline">
              Log In
            </button>
          </p>
        )}
      </div>
    </MobileShell>
  );
};
