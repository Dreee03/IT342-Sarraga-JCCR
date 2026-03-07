import { useState } from "react";

const API_URL = "http://localhost:8080/api/auth/login";

const styles = {
	form: {
		display: "flex",
		flexDirection: "column",
		gap: "12px"
	},
	label: {
		display: "flex",
		flexDirection: "column",
		gap: "6px",
		fontSize: "14px",
		color: "#1f2937"
	},
	input: {
		padding: "12px",
		borderRadius: "8px",
		border: "1px solid #cbd5e1",
		fontSize: "14px",
		outline: "none"
	},
	button: {
		marginTop: "8px",
		padding: "12px",
		border: "none",
		borderRadius: "8px",
		background: "#2563eb",
		color: "#ffffff",
		fontSize: "15px",
		fontWeight: 600,
		cursor: "pointer"
	},
	message: {
		margin: 0,
		padding: "10px 12px",
		borderRadius: "8px",
		fontSize: "14px"
	}
};

function Login({ onLoginSuccess }) {
	const [formData, setFormData] = useState({
		email: "",
		password: ""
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
				password: formData.password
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
			setFormData({ email: trimmedEmail, password: "" });

			if (onLoginSuccess) {
				onLoginSuccess(trimmedEmail);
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
		<form onSubmit={handleSubmit} style={styles.form}>
			<label style={styles.label}>
				Email
				<input
					type="email"
					name="email"
					value={formData.email}
					onChange={handleChange}
					placeholder="Enter your email"
					style={styles.input}
					required
				/>
			</label>

			<label style={styles.label}>
				Password
				<input
					type="password"
					name="password"
					value={formData.password}
					onChange={handleChange}
					placeholder="Enter your password"
					style={styles.input}
					required
				/>
			</label>

			{feedback.message ? (
				<p
					style={{
						...styles.message,
						background: feedback.type === "success" ? "#dcfce7" : "#fee2e2",
						color: feedback.type === "success" ? "#166534" : "#b91c1c"
					}}
				>
					{feedback.message}
				</p>
			) : null}

			<button type="submit" style={styles.button} disabled={isSubmitting}>
				{isSubmitting ? "Logging in..." : "Login"}
			</button>
		</form>
	);
}

export default Login;
