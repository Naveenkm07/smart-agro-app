import { useState } from "react";
import { useNavigate } from "react-router";
import { Phone, ArrowRight } from "lucide-react";

export function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setLoading(true);
      setTimeout(() => {
        setOtpSent(true);
        setLoading(false);
      }, 1500);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setLoading(true);
      setTimeout(() => {
        const isNewUser = !localStorage.getItem("user_profile");
        navigate(isNewUser ? "/profile-setup" : "/app");
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 bg-[#2E7D32]/10 rounded-full mb-6">
            <Phone className="w-12 h-12 text-[#2E7D32]" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Welcome Back</h1>
          <p className="text-gray-600">
            {otpSent ? "Enter the OTP sent to your phone" : "Enter your mobile number to continue"}
          </p>
        </div>

        {!otpSent ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="flex items-center gap-3">
                <span className="text-lg font-medium text-gray-700 bg-gray-100 px-4 py-4 rounded-xl">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="flex-1 px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleSendOTP}
              disabled={phone.length !== 10 || loading}
              className="w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
            >
              {loading ? "Sending..." : "Send OTP"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter OTP
              </label>
              <input
                type="tel"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full px-4 py-4 text-2xl text-center tracking-widest border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none font-mono"
              />
            </div>

            <button
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6 || loading}
              className="w-full py-4 bg-[#2E7D32] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
            >
              {loading ? "Verifying..." : "Verify & Continue"}
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setOtpSent(false)}
              className="w-full text-[#2E7D32] font-medium"
            >
              Change Number
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
