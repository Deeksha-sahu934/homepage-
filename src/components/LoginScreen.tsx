import { useState } from "react";
import { Eye, EyeOff, Leaf } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function LoginScreen() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login/register logic here
    console.log("Form submitted:", { activeTab, phoneNumber, password, countryCode });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Logo Section */}
        <div className="text-center mb-12 pt-8">
          <div className="w-20 h-20 bg-green-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <Leaf className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Fasal Vivaran</h1>
          <p className="text-gray-600">Smart farming solutions at your fingertips</p>
        </div>

        {/* Toggle Buttons */}
        <div className="bg-gray-100 rounded-xl p-1 mb-8 flex">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              activeTab === "login"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              activeTab === "register"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Phone Number Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone Number</label>
            <div className="flex gap-3">
              <Select value={countryCode} onValueChange={setCountryCode}>
                <SelectTrigger className="w-24 rounded-xl border-gray-200 focus:border-green-400 focus:ring-green-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="+91">🇮🇳 +91</SelectItem>
                  <SelectItem value="+1">🇺🇸 +1</SelectItem>
                  <SelectItem value="+44">🇬🇧 +44</SelectItem>
                  <SelectItem value="+86">🇨🇳 +86</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="flex-1 rounded-xl border-gray-200 focus:border-green-400 focus:ring-green-400 h-12"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-12 rounded-xl border-gray-200 focus:border-green-400 focus:ring-green-400 h-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          {activeTab === "login" && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl h-12 font-medium mt-8"
          >
            {activeTab === "login" ? "Login" : "Create Account"}
          </Button>
        </form>
      </div>

      {/* Footer Links */}
      <div className="px-6 py-6 border-t border-gray-100">
        <div className="flex justify-center space-x-8">
          <button className="text-sm text-gray-500 hover:text-gray-700">
            Privacy Policy
          </button>
          <button className="text-sm text-gray-500 hover:text-gray-700">
            Support
          </button>
        </div>
      </div>
    </div>
  );
}