import { useState } from "react";

function RegisterForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  function validate(data) {
    let newErrors = {};

    if (data.username.length < 3 && data.username.length > 0) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    if (data.email && !data.email.includes("@")) {
      newErrors.email = 'Please enter a valid email containing "@"';
    }

    if (data.password && data.password.length < 8) {
      newErrors.password = `Password is too short (${data.password.length}/8 characters)`;
    }

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;

    const updatedForm = {
      ...form,
      [name]: value,
    };

    setForm(updatedForm);
    setErrors(validate(updatedForm));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully!");
    }
  }

  return (
    <div className="overlay">
      <div className="form-container">
        <h2>Create an Account</h2>

        <form onSubmit={handleSubmit}>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className={errors.username ? "error-input" : ""}
          />
          {errors.username && <p className="error">{errors.username}</p>}

          <label>Email:</label>
          <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? "error-input" : ""}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterForm;
