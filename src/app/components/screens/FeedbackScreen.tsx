import { useState } from "react";
import { useNavigate } from "react-router";
import { MessageSquare, Star, Send, CheckCircle } from "lucide-react";

export function FeedbackScreen() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0 && feedback.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        navigate("/app/profile");
      }, 2000);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            Your feedback helps us improve KrushikaDhara for farmers like you.
          </p>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#2E7D32] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2 h-2 bg-[#2E7D32] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2 h-2 bg-[#2E7D32] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white p-6 pb-12">
        <button onClick={() => navigate("/app/profile")} className="mb-6 text-white/80 hover:text-white">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Send Feedback</h1>
        </div>
        <p className="text-white/90">Help us serve you better</p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 -mt-6 pb-8">
        <div className="bg-white rounded-2xl p-6 shadow-md space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              How would you rate KrushikaDhara?
            </label>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  <Star
                    className={`w-12 h-12 ${
                      star <= rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-sm text-gray-600 mt-3">
                {rating === 5
                  ? "Excellent! Thank you! 🌟"
                  : rating === 4
                  ? "Great! We appreciate it! 👍"
                  : rating === 3
                  ? "Good! We can do better! 😊"
                  : rating === 2
                  ? "We'll improve! 💪"
                  : "Sorry to hear that! We'll work harder! 🙏"}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tell us more (optional)
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="What features do you love? What can we improve?"
              rows={6}
              className="w-full px-4 py-4 text-base border-2 border-gray-200 rounded-xl focus:border-[#2E7D32] focus:outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("/app/profile")}
              className="py-4 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={rating === 0}
              className="py-4 bg-[#2E7D32] text-white rounded-full font-bold flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:bg-[#1B5E20] transition-colors"
            >
              Send
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 rounded-2xl p-5 border border-blue-200">
          <p className="text-sm text-blue-900">
            💬 Your feedback is valuable! We read every submission and use it to make KrushikaDhara better for all farmers.
          </p>
        </div>
      </form>
    </div>
  );
}
