import { useState } from "react";

const API_URL = "http://localhost:8080/api/auth/register";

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
	},
	hint: {
		margin: 0,
		fontSize: "13px",
		color: "#475569"
	}
};

function Register({ onRegistered }) {
	const [formData, setFormData] = useState({
		name: "",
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
			const payload = {
				name: formData.name.trim().replace(/\s+/g, " "),
				email: formData.email.trim().toLowerCase(),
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
				throw new Error(data.message || "Registration failed.");
			}

			setFeedback({
				type: "success",
				message: `${data.message} You can now log in.`
			});
			setFormData({ name: "", email: "", password: "" });

			if (onRegistered) {
				setTimeout(() => {
					onRegistered();
				}, 900);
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
				Full Name
				<input
					type="text"
					name="name"
					value={formData.name}
					onChange={handleChange}
					placeholder="Enter your full name"
					style={styles.input}
					required
				/>
			</label>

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
					placeholder="Create a password"
					style={styles.input}
					minLength={8}
					required
				/>
			</label>

			<p style={styles.hint}>Password must be at least 8 characters.</p>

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
				{isSubmitting ? "Creating account..." : "Register"}
			</button>
		</form>
	);
}

export default Register;
