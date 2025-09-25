import React from "react";
import { Separator } from "./ui/separator";
import {
  Mail,
  Phone,
  HelpCircle,
  Shield,
  FileText,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 WPI Internal Portal. All rights reserved.
            Version 2.1.3
          </p>
        </div>
      </div>
    </footer>
  );
}