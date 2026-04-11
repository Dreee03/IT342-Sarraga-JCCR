import { useMemo, useState } from "react";
import marketplaceCars from "../data/marketplaceCars";

const formatMoney = (value) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0
  }).format(value);

function MarketplaceDashboard({ user, onLogout }) {
  const role = (user?.role || "CUSTOMER").toUpperCase();
  const isCustomer = role === "CUSTOMER";
  const isCarOwner = role === "CAR_OWNER";
  const isAdmin = role === "ADMIN";

  const [listings, setListings] = useState(marketplaceCars);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [ownerFilter, setOwnerFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("recommended");
  const [activeNav, setActiveNav] = useState("all");
  const [rentedIds, setRentedIds] = useState([]);
  const [bookingRequests, setBookingRequests] = useState([]);
  const [editingCarId, setEditingCarId] = useState(null);
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    type: "Sedan",
    transmission: "Automatic",
    fuel: "Gasoline",
    seats: 5,
    pricePerDay: 2500,
    location: "Cebu City",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
  });
  const [banner, setBanner] = useState("");

  const types = useMemo(() => {
    const uniqueTypes = [...new Set(listings.map((car) => car.type))];
    return ["ALL", ...uniqueTypes];
  }, [listings]);

  const ownerKinds = ["ALL", "Company", "Car Owner"];

  const navItems = [
    { key: "all", label: "All Cars" },
    { key: "popular", label: "Popular" },
    { key: "new", label: "New Listings" },
    { key: "suv-van", label: "SUV & Van" },
    { key: "budget", label: "Budget Friendly" }
  ];

  const resetForm = () => {
    setFormData({
      brand: "",
      model: "",
      type: "Sedan",
      transmission: "Automatic",
      fuel: "Gasoline",
      seats: 5,
      pricePerDay: 2500,
      location: "Cebu City",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    });
    setEditingCarId(null);
  };

  const handleNavClick = (key) => {
    setActiveNav(key);

    if (key === "all") {
      setTypeFilter("ALL");
      setOwnerFilter("ALL");
      setSortBy("recommended");
      return;
    }

    if (key === "popular") {
      setSortBy("rating");
      return;
    }

    if (key === "new") {
      setSortBy("recommended");
      return;
    }

    if (key === "suv-van") {
      setTypeFilter("SUV");
      return;
    }

    if (key === "budget") {
      setSortBy("price-low");
    }
  };

  const handleRent = (car) => {
    if (!isCustomer) {
      setBanner("Only customers can book cars.");
      return;
    }

    if (!car.available || rentedIds.includes(car.id)) {
      return;
    }

    setRentedIds((current) => [...current, car.id]);
    setBookingRequests((current) => [
      {
        id: Date.now(),
        carId: car.id,
        carLabel: `${car.brand} ${car.model}`,
        customerEmail: user.email,
        status: "PENDING"
      },
      ...current
    ]);
    setBanner(`Reservation request created for ${car.brand} ${car.model}.`);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: name === "seats" || name === "pricePerDay" ? Number(value) : value
    }));
  };

  const handleAddOrUpdateListing = (event) => {
    event.preventDefault();

    if (!(isCarOwner || isAdmin)) {
      setBanner("Only car owners and admins can add listings.");
      return;
    }

    if (!formData.brand.trim() || !formData.model.trim()) {
      setBanner("Brand and model are required.");
      return;
    }

    if (editingCarId) {
      setListings((current) =>
        current.map((car) =>
          car.id === editingCarId
            ? {
                ...car,
                ...formData,
                owner: isAdmin ? car.owner : user.email,
                ownerType: isAdmin ? car.ownerType : "Car Owner"
              }
            : car
        )
      );
      setBanner("Listing updated successfully.");
      resetForm();
      return;
    }

    const newListing = {
      id: Date.now(),
      ...formData,
      owner: isAdmin ? "Admin Managed" : user.email,
      ownerType: isAdmin ? "Company" : "Car Owner",
      rating: 4.5,
      available: true
    };

    setListings((current) => [newListing, ...current]);
    setBanner("New listing added.");
    resetForm();
  };

  const handleEditListing = (car) => {
    if (!isAdmin) {
      setBanner("Only admins can edit listings.");
      return;
    }

    setEditingCarId(car.id);
    setFormData({
      brand: car.brand,
      model: car.model,
      type: car.type,
      transmission: car.transmission,
      fuel: car.fuel,
      seats: car.seats,
      pricePerDay: car.pricePerDay,
      location: car.location,
      image: car.image
    });
    setBanner(`Editing ${car.brand} ${car.model}.`);
  };

  const handleDeleteListing = (carId) => {
    if (!isAdmin) {
      setBanner("Only admins can delete listings.");
      return;
    }

    setListings((current) => current.filter((car) => car.id !== carId));
    setBookingRequests((current) => current.filter((request) => request.carId !== carId));
    setBanner("Listing deleted.");
  };

  const handleBookingDecision = (requestId, status) => {
    if (!isCarOwner) {
      setBanner("Only car owners can approve or disapprove bookings.");
      return;
    }

    setBookingRequests((current) =>
      current.map((request) =>
        request.id === requestId
          ? {
              ...request,
              status
            }
          : request
      )
    );

    setBanner(`Booking ${status.toLowerCase()}.`);
  };

  const filteredCars = useMemo(() => {
    const needle = search.trim().toLowerCase();

    const matches = listings.filter((car) => {
      const matchesSearch =
        needle.length === 0 ||
        `${car.brand} ${car.model} ${car.owner} ${car.location}`.toLowerCase().includes(needle);
      const matchesType = typeFilter === "ALL" || car.type === typeFilter;
      const matchesOwner = ownerFilter === "ALL" || car.ownerType === ownerFilter;
      const matchesNav =
        activeNav === "all" ||
        (activeNav === "popular" && car.rating >= 4.7) ||
        (activeNav === "new" && car.id >= 6) ||
        (activeNav === "suv-van" && ["SUV", "Van", "MPV"].includes(car.type)) ||
        (activeNav === "budget" && car.pricePerDay <= 3000);

      return matchesSearch && matchesType && matchesOwner && matchesNav;
    });

    const sorted = [...matches];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [search, typeFilter, ownerFilter, sortBy, activeNav, listings]);

  return (
    <div className="market-wrap">
      <header className="market-topbar">
        <div className="market-branding">
          <p className="lux-kicker">Marketplace Dashboard</p>
          <h2>Cars For Rent</h2>
        </div>

        <div className="market-top-actions">
          <input
            type="text"
            className="market-input market-search-top"
            placeholder="Search by brand, model, owner, location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select className="market-input market-sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button type="button" className="lux-ghost-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {banner ? <p className="market-banner">{banner}</p> : null}

      <nav className="market-nav">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={activeNav === item.key ? "active" : ""}
            onClick={() => handleNavClick(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="market-body">
        <aside className="market-sidebar">
          <p className="market-sidebar-title">Filters</p>

          <label>
            Car Type
            <select
              className="market-input"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label>
            Listed By
            <select
              className="market-input"
              value={ownerFilter}
              onChange={(event) => setOwnerFilter(event.target.value)}
            >
              {ownerKinds.map((kind) => (
                <option key={kind} value={kind}>
                  {kind}
                </option>
              ))}
            </select>
          </label>

          <div className="market-meta market-meta-sidebar">
            <p>
              <strong>{filteredCars.length}</strong> listings found
            </p>
            <p>Welcome, {user.email}</p>
            <p className="market-role-chip">Role: {user.role}</p>
          </div>

          {(isCarOwner || isAdmin) ? (
            <form className="market-admin-form" onSubmit={handleAddOrUpdateListing}>
              <p className="market-sidebar-title">{editingCarId ? "Edit Listing" : "Add Listing"}</p>
              <input
                className="market-input"
                name="brand"
                value={formData.brand}
                onChange={handleFormChange}
                placeholder="Brand"
              />
              <input
                className="market-input"
                name="model"
                value={formData.model}
                onChange={handleFormChange}
                placeholder="Model"
              />
              <input
                className="market-input"
                name="location"
                value={formData.location}
                onChange={handleFormChange}
                placeholder="Location"
              />
              <input
                className="market-input"
                name="pricePerDay"
                type="number"
                min="1"
                value={formData.pricePerDay}
                onChange={handleFormChange}
                placeholder="Price per day"
              />
              <div className="market-admin-actions">
                <button type="submit" className="car-rent-btn">
                  {editingCarId ? "Update" : "Add"}
                </button>
                {editingCarId ? (
                  <button type="button" className="lux-ghost-btn" onClick={resetForm}>
                    Cancel
                  </button>
                ) : null}
              </div>
            </form>
          ) : null}

          {isCarOwner ? (
            <section className="market-bookings">
              <p className="market-sidebar-title">Booking Requests</p>
              {bookingRequests.length === 0 ? <p className="market-empty-note">No booking requests yet.</p> : null}
              {bookingRequests.map((request) => (
                <article key={request.id} className="booking-item">
                  <p>{request.carLabel}</p>
                  <span>{request.customerEmail}</span>
                  <span className={`booking-status ${request.status.toLowerCase()}`}>{request.status}</span>
                  <div className="booking-actions">
                    <button type="button" onClick={() => handleBookingDecision(request.id, "APPROVED")}>Approve</button>
                    <button type="button" onClick={() => handleBookingDecision(request.id, "DISAPPROVED")}>Disapprove</button>
                  </div>
                </article>
              ))}
            </section>
          ) : null}
        </aside>

        <section className="market-grid">
          {filteredCars.map((car) => (
            <article key={car.id} className="car-card">
              <div className="car-media">
                <img src={car.image} alt={`${car.brand} ${car.model}`} loading="lazy" />
                <span className={`car-tag ${car.available && !rentedIds.includes(car.id) ? "available" : "booked"}`}>
                  {car.available && !rentedIds.includes(car.id) ? "Available" : "Booked"}
                </span>
              </div>

              <div className="car-content">
                <h3>
                  {car.brand} {car.model}
                </h3>
                <p className="car-owner">by {car.owner}</p>
                <p className="car-meta-top">
                  {car.ownerType} • {car.location}
                </p>
                <p className="car-specs">
                  {car.type} • {car.transmission} • {car.fuel} • {car.seats} seats
                </p>

                <div className="car-footer">
                  <div>
                    <p className="car-price">{formatMoney(car.pricePerDay)}</p>
                    <span className="car-price-unit">per day • ? {car.rating}</span>
                  </div>

                  {isCustomer ? (
                    <button
                      type="button"
                      className="car-rent-btn"
                      onClick={() => handleRent(car)}
                      disabled={!car.available || rentedIds.includes(car.id)}
                    >
                      {car.available && !rentedIds.includes(car.id) ? "Rent Now" : "Unavailable"}
                    </button>
                  ) : null}

                  {isAdmin ? (
                    <div className="car-admin-actions">
                      <button type="button" className="car-rent-btn" onClick={() => handleEditListing(car)}>
                        Edit
                      </button>
                      <button type="button" className="lux-ghost-btn" onClick={() => handleDeleteListing(car.id)}>
                        Delete
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export default MarketplaceDashboard;
