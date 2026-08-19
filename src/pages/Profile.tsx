import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import { useToastContext } from "../components/Toast/ToastContext";
import useForm from "../hooks/useForm";

const Profile = () => {
  const { toast } = useToastContext();

  const {
    formData,
    errors,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
  } = useForm();

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      toast.error("Please fix the errors in the form.");
      return;
    }

    toast.success("Profile updated successfully!");

    resetForm();
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Profile</h1>

        <p>
          Update your personal information and account details.
        </p>
      </div>

      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >
        <Input
          label="Full Name"
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your full name"
          error={errors.fullName}
        />

        <Input
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your email address"
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your password"
          error={errors.password}
        />

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Confirm your password"
          error={errors.confirmPassword}
        />

        <div className="form-field">
          <label htmlFor="bio">Bio</label>

          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Tell us a little about yourself"
            rows={5}
          />

          {errors.bio && (
            <span className="input-error">
              {errors.bio}
            </span>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
        >
          Save Profile
        </Button>
      </form>
    </div>
  );
};

export default Profile;