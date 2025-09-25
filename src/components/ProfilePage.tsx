import { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import {
  User,
  Mail,
  Phone,
  Users,
  Settings,
  Edit,
  Save,
  X,
  Eye,
  EyeOff,
  Upload,
} from "lucide-react";

interface ProfilePageProps {
  username: string;
}

const countryStateMap: Record<string, string[]> = {
  "United States": [
    "California",
    "Texas",
    "New York",
    "Florida",
  ],
  Canada: ["Ontario", "Quebec", "British Columbia", "Alberta"],
  India: ["Maharashtra", "Karnataka", "Delhi", "Tamil Nadu"],
};

export function ProfilePage({ username }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "Tech Solutions Inc.",
    email: "contact@techsolutions.com",
    username: username,
    password: "Password@123",
    phone: "+1 (555) 123-4567",
    logo: "", // <-- added field
    address: {
      country: "United States",
      state: "California",
      city: "Silicon Valley",
      street: "1234 Technology Drive",
      zipCode: "94025",
    },
    dealerCode: "TSI001",
    registrationDate: "January 15, 2020",
    assignedTechnicians: [
      {
        id: "T001",
        name: "John Smith",
        email: "john.smith@wpi.com",
        phone: "+1 (555) 234-5678",
        specialization: "Electronics & Power Systems",
        status: "Active",
      },
      {
        id: "T002",
        name: "Sarah Johnson",
        email: "sarah.johnson@wpi.com",
        phone: "+1 (555) 345-6789",
        specialization: "Hydraulics & Mechanical",
        status: "Active",
      },
    ],
  });

  const [editData, setEditData] = useState({ ...profileData });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({ ...profileData });
  };

  const handleSave = () => {
    setProfileData({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...profileData });
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      setEditData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value,
        },
      }));
    } else {
      setEditData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleLogoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        setEditData((prev) => ({
          ...prev,
          logo: reader.result as string,
        }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1>Profile</h1>
            <p className="text-muted-foreground">
              Manage your dealer account information and view
              assigned technicians.
            </p>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (
              <Button
                onClick={handleEdit}
                className="flex items-center gap-2"
              >
                <Edit className="h-4 w-4" />
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={handleSave}
                  className="flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Combined Info Card */}
          <Card className="lg:col-span-2 space-y-6 card-enhanced">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                User Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.name
                        : profileData.name
                    }
                    onChange={(e) =>
                      handleInputChange("name", e.target.value)
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Username</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.username
                        : profileData.username
                    }
                    onChange={(e) =>
                      handleInputChange(
                        "username",
                        e.target.value,
                      )
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      type={
                        isEditing
                          ? showPassword
                            ? "text"
                            : "password"
                          : "password"
                      }
                      value={
                        isEditing
                          ? editData.password
                          : profileData.password
                      }
                      onChange={(e) =>
                        handleInputChange(
                          "password",
                          e.target.value,
                        )
                      }
                      disabled={!isEditing}
                    />
                    {isEditing && (
                      <button
                        type="button"
                        className="absolute right-2 top-2 text-gray-500"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={
                      isEditing
                        ? editData.email
                        : profileData.email
                    }
                    onChange={(e) =>
                      handleInputChange("email", e.target.value)
                    }
                    disabled={!isEditing}
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.phone
                        : profileData.phone
                    }
                    onChange={(e) =>
                      handleInputChange("phone", e.target.value)
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Country</Label>
                  {isEditing ? (
                    <select
                      value={editData.address.country}
                      onChange={(e) =>
                        handleInputChange(
                          "address.country",
                          e.target.value,
                        )
                      }
                      className="w-full border rounded p-2"
                    >
                      {Object.keys(countryStateMap).map(
                        (country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ),
                      )}
                    </select>
                  ) : (
                    <Input
                      value={profileData.address.country}
                      disabled
                    />
                  )}
                </div>
              </div>

              {/* Address Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>State</Label>
                  {isEditing ? (
                    <select
                      value={editData.address.state}
                      onChange={(e) =>
                        handleInputChange(
                          "address.state",
                          e.target.value,
                        )
                      }
                      className="w-full border rounded p-2"
                    >
                      {countryStateMap[
                        editData.address.country
                      ]?.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      value={profileData.address.state}
                      disabled
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.address.city
                        : profileData.address.city
                    }
                    onChange={(e) =>
                      handleInputChange(
                        "address.city",
                        e.target.value,
                      )
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Street</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.address.street
                        : profileData.address.street
                    }
                    onChange={(e) =>
                      handleInputChange(
                        "address.street",
                        e.target.value,
                      )
                    }
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Zip Code</Label>
                  <Input
                    value={
                      isEditing
                        ? editData.address.zipCode
                        : profileData.address.zipCode
                    }
                    onChange={(e) =>
                      handleInputChange(
                        "address.zipCode",
                        e.target.value,
                      )
                    }
                    disabled={!isEditing}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}