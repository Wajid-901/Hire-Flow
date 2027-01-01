import { useState } from "react";
import { BsLock, BsCheckCircle } from "react-icons/bs";
import Button from "../common/Button";
import Input from "../common/Input";
import ErrorMessage from "../common/ErrorMessage";
import axiosInstance from "../../api/axiosInstance";
import { useToast } from "../../contexts/ToastContext";

const ChangePasswordForm = () => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Validation
    if (formData.newPassword.length < 8) {
      setError("New password must be at least 8 characters long");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setError("New password must be different from current password");
      return;
    }

    setLoading(true);

    try {
      const response = await axiosInstance.post("/auth/change-password", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      if (response.data.success) {
        toast.success("Password changed successfully");
        setSuccess(true);
        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to change password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#16181d] border border-[#2a2d35] shadow-sm rounded-2xl p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-100 mb-2">Change Password</h2>
        <p className="text-gray-400 text-sm">
          Update your password to keep your account secure
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorMessage message={error} />}

        {success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
            <BsCheckCircle className="text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-emerald-700 font-medium">
                Password changed successfully!
              </p>
              <p className="text-emerald-600/80 text-sm mt-1">
                Your password has been updated. Please use your new password for
                future logins.
              </p>
            </div>
          </div>
        )}

        <Input
          label="Current Password"
          type="password"
          name="currentPassword"
          placeholder="Enter current password"
          value={formData.currentPassword}
          onChange={handleChange}
          required
          icon={<BsLock />}
        />

        <Input
          label="New Password"
          type="password"
          name="newPassword"
          placeholder="Enter new password"
          value={formData.newPassword}
          onChange={handleChange}
          required
          icon={<BsLock />}
        />

        <Input
          label="Confirm New Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm new password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          icon={<BsLock />}
        />

        {formData.newPassword && (
          <div className="rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-2">Password strength:</p>
            <div className="space-y-1">
              <div
                className={`text-xs ${
                  formData.newPassword.length >= 8
                    ? "text-emerald-600"
                    : "text-gray-500"
                }`}
              >
                {formData.newPassword.length >= 8 ? "✓" : "○"} At least 8
                characters
              </div>
              <div
                className={`text-xs ${
                  formData.newPassword !== formData.currentPassword &&
                  formData.newPassword
                    ? "text-emerald-600"
                    : "text-gray-500"
                }`}
              >
                {formData.newPassword !== formData.currentPassword &&
                formData.newPassword
                  ? "✓"
                  : "○"}{" "}
                Different from current password
              </div>
              <div
                className={`text-xs ${
                  formData.newPassword === formData.confirmPassword &&
                  formData.newPassword
                    ? "text-emerald-600"
                    : "text-gray-500"
                }`}
              >
                {formData.newPassword === formData.confirmPassword &&
                formData.newPassword
                  ? "✓"
                  : "○"}{" "}
                Passwords match
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
              });
              setError("");
              setSuccess(false);
            }}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordForm;
