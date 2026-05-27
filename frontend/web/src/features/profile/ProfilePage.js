import { useMemo, useContext } from "react";
import AppContext from "../../context/AppContext";

const styles = {
	page: {
		display: "grid",
		gap: "18px"
	},
	card: {
		borderRadius: "26px",
		border: "1px solid rgba(212, 175, 55, 0.16)",
		background:
			"radial-gradient(circle at top right, rgba(212, 175, 55, 0.09), transparent 30%), linear-gradient(180deg, rgba(14, 14, 14, 0.96), rgba(10, 10, 10, 0.92))",
		boxShadow: "0 18px 50px rgba(0, 0, 0, 0.35)",
		padding: "24px"
	},
	headerRow: {
		display: "grid",
		gridTemplateColumns: "auto 1fr",
		gap: "16px",
		alignItems: "center"
	},
	avatar: {
		width: "62px",
		height: "62px",
		borderRadius: "16px",
		display: "grid",
		placeItems: "center",
		background: "linear-gradient(135deg, #d4af37, #f6e08c)",
		color: "#111111",
		fontWeight: 900,
		fontSize: "22px"
	},
	title: {
		margin: 0,
		fontSize: "24px",
		fontWeight: 900,
		letterSpacing: "-0.02em",
		color: "#f8fafc"
	},
	subtitle: {
		margin: "6px 0 0",
		fontSize: "13px",
		color: "#9ca3af"
	},
	badges: {
		display: "flex",
		gap: "10px",
		flexWrap: "wrap",
		marginTop: "12px"
	},
	badge: {
		padding: "7px 12px",
		borderRadius: "999px",
		border: "1px solid rgba(212, 175, 55, 0.32)",
		background: "rgba(212, 175, 55, 0.12)",
		color: "#f8fafc",
		fontSize: "12px",
		fontWeight: 800
	},
	metrics: {
		display: "grid",
		gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
		gap: "12px",
		marginTop: "18px"
	},
	metric: {
		borderRadius: "16px",
		border: "1px solid rgba(212, 175, 55, 0.18)",
		background: "rgba(255, 255, 255, 0.03)",
		padding: "14px"
	},
	metricValue: {
		margin: 0,
		fontSize: "22px",
		color: "#d4af37",
		fontWeight: 900
	},
	metricLabel: {
		margin: "6px 0 0",
		color: "#9ca3af",
		fontSize: "12px",
		fontWeight: 700
	},
	sectionTitle: {
		margin: "0 0 12px",
		fontSize: "17px",
		color: "#f8fafc",
		fontWeight: 900
	},
	logList: {
		display: "grid",
		gap: "12px"
	},
	logItem: {
		borderRadius: "14px",
		border: "1px solid rgba(212, 175, 55, 0.14)",
		background: "rgba(255, 255, 255, 0.03)",
		padding: "14px",
		display: "grid",
		gap: "8px"
	},
	logTop: {
		display: "flex",
		justifyContent: "space-between",
		gap: "10px",
		flexWrap: "wrap",
		color: "#f8fafc",
		fontSize: "13px",
		fontWeight: 700
	},
	logMeta: {
		margin: 0,
		color: "#9ca3af",
		fontSize: "12px"
	},
	logFeedback: {
		margin: 0,
		color: "#d1d5db",
		fontSize: "12px",
		lineHeight: 1.6
	},
	statusGood: {
		padding: "3px 10px",
		borderRadius: "999px",
		border: "1px solid rgba(34, 197, 94, 0.4)",
		color: "#86efac",
		background: "rgba(34, 197, 94, 0.14)",
		fontSize: "11px",
		fontWeight: 800
	},
	ownerGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
		gap: "12px"
	},
	ownerPanel: {
		borderRadius: "16px",
		border: "1px solid rgba(212, 175, 55, 0.16)",
		background: "rgba(255, 255, 255, 0.03)",
		padding: "14px"
	},
	ownerPanelTitle: {
		margin: 0,
		fontSize: "14px",
		fontWeight: 800,
		color: "#f8fafc"
	},
	ownerPanelMeta: {
		margin: "7px 0 0",
		color: "#9ca3af",
		fontSize: "12px"
	}
};

const ownerFleetHighlights = [
	"4 active luxury vehicles",
	"12 upcoming reservations",
	"4.9 owner partner score"
];

function CustomerTrustProfile() {
	const { user, bookings } = useContext(AppContext);

	const userEmail = user?.email;

	const userBookings = useMemo(() => {
		if (!userEmail || !Array.isArray(bookings)) return [];
		return bookings.filter((b) => (b.renterEmail || "").toLowerCase() === userEmail.toLowerCase());
	}, [bookings, userEmail]);

	const totalSuccessful = userBookings.length;
	const avgRating = user?.rating || 0;
	const tierHistory = Array.from(new Set(userBookings.map((b) => (b.makeModel || b.carId || "").split(" ")[0]))).filter(Boolean).join(" · ");

	return (
		<div style={styles.page}>
			<article style={styles.card}>
				<div style={styles.headerRow}>
					<div style={styles.avatar}>{(userEmail || "R").slice(0, 1).toUpperCase()}</div>
					<div>
						<h2 style={styles.title}>The Renter Trust Profile</h2>
						<p style={styles.subtitle}>{userEmail || "customer@jccr.com"} · Public renter profile for owner verification</p>
						<div style={styles.badges}>
							<span style={styles.badge}>Verified Driver</span>
							<span style={styles.badge}>Member Since {user?.createdAt ? new Date(user.createdAt).toLocaleString() : "—"}</span>
							<span style={styles.badge}>Reliability {avgRating ? avgRating.toFixed(2) : "—"} ★</span>
						</div>
					</div>
				</div>

				<div style={styles.metrics}>
					<article style={styles.metric}>
						<p style={styles.metricValue}>{totalSuccessful}</p>
						<p style={styles.metricLabel}>Total Successful Rentals</p>
					</article>
					<article style={styles.metric}>
						<p style={styles.metricValue}>{avgRating ? avgRating.toFixed(2) : "—"} ★</p>
						<p style={styles.metricLabel}>Average Renter Rating</p>
					</article>
					<article style={styles.metric}>
						<p style={styles.metricValue}>{tierHistory || "—"}</p>
						<p style={styles.metricLabel}>Vehicle Tier History</p>
					</article>
				</div>
			</article>

			<article style={styles.card}>
				<h3 style={styles.sectionTitle}>Rental Pedigree · History Log</h3>
				<div style={styles.logList}>
					{userBookings.length === 0 ? (
						<p style={styles.logMeta}>No booking history yet.</p>
					) : (
						userBookings.map((entry) => (
							<article key={entry.bookingId} style={styles.logItem}>
								<div style={styles.logTop}>
									<span>{`Car #${entry.carId}`}</span>
									<span style={styles.statusGood}>✅ {entry.status || "PENDING"}</span>
								</div>
								<p style={styles.logMeta}>{entry.startDate ? new Date(entry.startDate).toLocaleString(undefined, { month: "long", year: "numeric" }) : "—"} · {entry.startDate} - {entry.endDate}</p>
								<p style={styles.logFeedback}>Total: {entry.totalPrice || "—"}</p>
							</article>
						))
					)}
				</div>
			</article>
		</div>
	);
}

function OwnerSuiteProfile({ userEmail }) {
	const { cars } = useContext(AppContext) || {};
	const nextCar = Array.isArray(cars) && cars.length ? cars[0].makeModel : null;

	return (
		<div style={styles.page}>
			<article style={styles.card}>
				<div style={styles.headerRow}>
					<div style={styles.avatar}>{(userEmail || "O").slice(0, 1).toUpperCase()}</div>
					<div>
						<h2 style={styles.title}>The Owner's Suite</h2>
						<p style={styles.subtitle}>{userEmail || "owner@jccr.com"} · Fleet partner profile</p>
						<div style={styles.badges}>
							<span style={styles.badge}>Verified Owner</span>
							<span style={styles.badge}>Premium Fleet Partner</span>
						</div>
					</div>
				</div>

				<div style={styles.metrics}>
					<article style={styles.metric}>
						<p style={styles.metricValue}>PHP 120,400</p>
						<p style={styles.metricLabel}>Total Revenue</p>
					</article>
					<article style={styles.metric}>
						<p style={styles.metricValue}>18</p>
						<p style={styles.metricLabel}>Active Bookings</p>
					</article>
					<article style={styles.metric}>
						<p style={styles.metricValue}>4.9 ★</p>
						<p style={styles.metricLabel}>Fleet Performance</p>
					</article>
				</div>
			</article>

			<article style={styles.card}>
				<h3 style={styles.sectionTitle}>Fleet Operations Snapshot</h3>
				<div style={styles.ownerGrid}>
					{ownerFleetHighlights.map((item) => (
						<article key={item} style={styles.ownerPanel}>
							<p style={styles.ownerPanelTitle}>{item}</p>
							<p style={styles.ownerPanelMeta}>Optimized for quick account review and approvals.</p>
						</article>
					))}
					<article style={styles.ownerPanel}>
						<p style={styles.ownerPanelTitle}>Next Pickup Window</p>
						<p style={styles.ownerPanelMeta}>Tomorrow · 09:30 AM · {nextCar || "—"}</p>
					</article>
				</div>
			</article>
		</div>
	);
}

function ProfilePage({ userEmail, userRole }) {
	const normalizedRole = useMemo(() => userRole || "CUSTOMER", [userRole]);

	if (normalizedRole === "CAR_OWNER" || normalizedRole === "ADMINISTRATOR") {
		return <OwnerSuiteProfile userEmail={userEmail} />;
	}

	return <CustomerTrustProfile userEmail={userEmail} />;
}

export default ProfilePage;
