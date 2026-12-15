
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./Booking.css";

function Booking() {
    const { t, i18n } = useTranslation();
    const form = useRef(null);

    const [overnight, setOvernight] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const today = new Date().toISOString().split("T")[0];

    const sendBooking = async (e) => {
        e.preventDefault();

        const data = new FormData(form.current);

        const arrival = data.get("check_in");
        const departure = data.get("check_out");

        if (overnight && (!arrival || !departure || departure <= arrival)) {
            setError(t("booking.validationDate"));
            setSuccess("");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess("");

        const bookingData = {
            access_key: "77434f64-f658-4453-b0d0-fb835c450e2f",
            subject: t("booking.emailSubject"),
            from_name: "KHUDOYANS WINERY",

            name: data.get("name"),
            phone: data.get("phone"),
            email: data.get("email"),
            visit_date: data.get("visit_date"),
            guests: data.get("guests"),
            visit_type: t(`booking.visitTypes.${data.get("visit_type")}`),

            overnight: overnight ? t("booking.yes") : t("booking.no"),
            check_in: overnight ? arrival : t("booking.notSpecified"),
            check_out: overnight ? departure : t("booking.notSpecified"),

            message: data.get("message") || t("booking.noMessage"),
            botcheck: data.get("botcheck") || ""
        };

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify(bookingData)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message ||
                    result.body?.message ||
                    t("booking.sendError")
                );
            }

            setSuccess(t("booking.success"));

            form.current.reset();
            setOvernight(false);

        } catch (err) {
            console.error("Booking error:", err);

            setError(
                err.message || t("booking.error")
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="booking-section" id="booking">

            <div className="booking-heading">
                <span className="booking-line"></span>
                <span className="booking-decoration">✦</span>
                <span className="booking-line"></span>

                <h2>{t("booking.title")}</h2>

                <p>{t("booking.subtitle")}</p>
            </div>

            <div className="booking-layout">

                {/* ՁԱԽ ԿՈՂՄ */}

                <div className="booking-info">

                    <div className="booking-info-card">
                        <div className="booking-icon"></div>

                        <div>
                            <h3>{t("booking.tastingTitle")}</h3>

                            <div className="booking-info-description">
                                <p>{t("booking.tasting1")}</p>
                                <p>{t("booking.tasting2")}</p>
                                <p>{t("booking.tasting3")}</p>
                                <p>{t("booking.tasting4")}</p>
                            </div>
                        </div>
                    </div>

                    <div className="booking-info-card">
                        <div className="booking-icon"></div>

                        <div>
                            <h3>{t("booking.overnightTitle")}</h3>
                            <p>{t("booking.overnightDescription")}</p>
                        </div>
                    </div>

                </div>

                {/* ԱՄՐԱԳՐՄԱՆ ՁԵՎ */}

                <form
                    ref={form}
                    className="booking-form"
                    onSubmit={sendBooking}
                >

                    {/* Spam Protection */}
                    <input
                        type="checkbox"
                        name="botcheck"
                        style={{ display: "none" }}
                        tabIndex="-1"
                        autoComplete="off"
                    />

                    <div className="booking-fields">

                        <div className="booking-field">
                            <label>{t("booking.name")} *</label>
                            <input
                                type="text"
                                name="name"
                                placeholder={t("booking.namePlaceholder")}
                                required
                            />
                        </div>

                        <div className="booking-field">
                            <label>{t("booking.phone")} *</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="+374 XX XXX XXX"
                                required
                            />
                        </div>

                        <div className="booking-field">
                            <label>{t("booking.email")} *</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="example@gmail.com"
                                required
                            />
                        </div>

                        <div className="booking-field">
                            <label>{t("booking.visitDate")} *</label>
                            <input
                                type="date"
                                name="visit_date"
                                min={today}
                                required
                            />
                        </div>

                        <div className="booking-field">
                            <label>{t("booking.guests")} *</label>
                            <select
                                name="guests"
                                defaultValue="2"
                                required
                            >
                                {Array.from({ length: 30 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                        {i + 1} {t("booking.person")}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="booking-field">
                            <label>{t("booking.visitType")} *</label>
                            <select
                                name="visit_type"
                                defaultValue="tasting"
                                required
                            >
                                <option value="tasting">
                                    {t("booking.visitTypes.tasting")}
                                </option>

                                <option value="tour">
                                    {t("booking.visitTypes.tour")}
                                </option>

                                <option value="tourAndTasting">
                                    {t("booking.visitTypes.tourAndTasting")}
                                </option>
                            </select>
                        </div>

                        <div className="booking-field overnight-field">
                            <label>{t("booking.overnight")}</label>

                            <label className="overnight-toggle">
                                <input
                                    type="checkbox"
                                    checked={overnight}
                                    onChange={(e) => {
                                        setOvernight(e.target.checked);
                                        setError("");
                                    }}
                                />

                                <span>{t("booking.overnightOption")}</span>
                            </label>
                        </div>

                        {overnight && (
                            <div className="overnight-dates">

                                <div className="booking-field">
                                    <label>{t("booking.checkIn")} *</label>
                                    <input
                                        type="date"
                                        name="check_in"
                                        min={today}
                                        required
                                    />
                                </div>

                                <div className="booking-field">
                                    <label>{t("booking.checkOut")} *</label>
                                    <input
                                        type="date"
                                        name="check_out"
                                        min={today}
                                        required
                                    />
                                </div>

                            </div>
                        )}

                        <div className="booking-field booking-message">
                            <label>{t("booking.message")}</label>
                            <textarea
                                name="message"
                                rows="3"
                                placeholder={t("booking.messagePlaceholder")}
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="booking-submit"
                        disabled={loading}
                    >
                        {loading
                            ? t("booking.sending")
                            : t("booking.submit")}
                    </button>

                    {success && (
                        <p className="booking-success">
                            {success}
                        </p>
                    )}

                    {error && (
                        <p className="booking-error">
                            {error}
                        </p>
                    )}

                </form>

            </div>
        </section>
    );
}

export default Booking;
