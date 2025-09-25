import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Building2 } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface LoginProps {
  onLogin: (username: string) => void;
  theme: string;
  onThemeChange: (theme: string) => void;
}

export default function Login({
  onLogin,
  theme,
  onThemeChange,
}: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      onLogin(username);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center blue-gradient-bg">
      <Card className="w-full max-w-md blue-enhanced-card shadow-2xl">
        <CardHeader className="space-y-1 text-center pb-6">
          <div className="flex justify-center mb-4">
            <Building2 className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl text-primary">
            WPI Internal Portal
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Sign in to access the claims processing system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-foreground font-medium"
              >
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-input-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-foreground font-medium"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
            <Button type="submit" className="w-full mt-6">
              Login
            </Button>
          </form>
          <div className="text-center">
            <Button
              variant="link"
              className="text-sm text-primary hover:text-primary/80"
            >
              Forgot password?
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}