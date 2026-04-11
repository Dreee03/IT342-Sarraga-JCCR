import { useState } from "react";

const API_URL = "http://localhost:8080/api/auth/login";

function Login({ onLoginSuccess }) {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		role: "CUSTOMER"
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [feedback, setFeedback] = useState({ type: "", message: "" });

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((current) => ({
			...current,
			[name]: value
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setIsSubmitting(true);
		setFeedback({ type: "", message: "" });

		try {
			const trimmedEmail = formData.email.trim().toLowerCase();
			const payload = {
				email: trimmedEmail,
				password: formData.password,
				role: formData.role
			};

			const response = await fetch(API_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(payload)
			});

			const data = await response.json();

			if (!response.ok || !data.success) {
				throw new Error(data.message || "Login failed.");
			}

			setFeedback({ type: "success", message: data.message });
			setFormData({ email: trimmedEmail, password: "", role: formData.role });

			if (onLoginSuccess) {
				onLoginSuccess({ email: trimmedEmail, role: data.role || formData.role });
			}
		} catch (error) {
			setFeedback({
				type: "error",
				message: error.message || "Unable to connect to the backend."
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="lux-form">
			<div className="lux-form-header">
				<h2>Member Login</h2>
				<p>Access your premium dashboard and manage your rental profile.</p>
			</div>

			<label className="lux-field-label">
				Email Address
				<div className="lux-input-shell">
					<span className="lux-input-icon" aria-hidden="true">
						<svg viewBox="0 0 24 24">
							<path d="M3 6h18v12H3V6zm2 2v.5L12 13l7-4.5V8l-7 4.4L5 8z" />
						</svg>
					</span>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						placeholder="name@email.com"
						className="lux-input"
						required
					/>
				</div>
			</label>

			<label className="lux-field-label">
				Password
				<div className="lux-input-shell">
					<span className="lux-input-icon" aria-hidden="true">
						<svg viewBox="0 0 24 24">
							<path d="M17 9h-1V7a4 4 0 10-8 0v2H7a2 2 0 00-2 2v7h14v-7a2 2 0 00-2-2zm-7-2a2 2 0 114 0v2h-4V7z" />
						</svg>
					</span>
					<input
						type="password"
						name="password"
						value={formData.password}
						onChange={handleChange}
						placeholder="Enter your secure password"
						className="lux-input"
						required
					/>
				</div>
			</label>

			<label className="lux-field-label">
				Role
				<div className="lux-input-shell">
					<span className="lux-input-icon" aria-hidden="true">
						<svg viewBox="0 0 24 24">
							<path d="M12 2l7 4v6c0 5-3.4 8.9-7 10-3.6-1.1-7-5-7-10V6l7-4zm0 3.2L8 7.4v4.6c0 3.5 2.1 6.2 4 7 1.9-.8 4-3.5 4-7V7.4l-4-2.2z" />
						</svg>
					</span>
					<select
						name="role"
						value={formData.role}
						onChange={handleChange}
						className="lux-input"
						required
					>
						<option value="CUSTOMER">Customer</option>
						<option value="CAR_OWNER">Car Owner</option>
						<option value="ADMIN">Admin</option>
					</select>
				</div>
			</label>

			{feedback.message ? (
				<p className={`lux-feedback ${feedback.type === "success" ? "success" : "error"}`}>
					{feedback.message}
				</p>
			) : null}

			<button type="submit" className="lux-primary-btn" disabled={isSubmitting}>
				{isSubmitting ? "Logging in..." : "Enter Dashboard"}
			</button>
		</form>
	);
}

export default Login;
