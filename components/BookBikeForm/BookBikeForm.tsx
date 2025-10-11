"use client";
import { useState, FormEvent } from "react";
import { useTranslation } from "react-i18next";

export default function BookBikeForm() {
  const { t } = useTranslation("bikeForm");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });
  const [dateInputType, setDateInputType] = useState<"text" | "date">("text");
  const [timeInputType, setTimeInputType] = useState<"text" | "time">("text");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: FormEvent) => e.preventDefault();

  const serviceOptions = [
    t("serviceOptions.guidedTour"),
    t("serviceOptions.hourlyRental"),
    t("serviceOptions.fullDayRental"),
    t("serviceOptions.airportTransfer"),
  ];

  return (
    <div className="w-full mx-auto bg-white/30 rounded-3xl p-[30px]">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="space-y-[30px]">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              {t("name")}
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={form.name}
              onChange={handleChange}
              placeholder={t("placeholders.name")}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              {t("phone")}
            </label>
            <input
              type="tel"
              name="phone"
              id="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder={t("placeholders.phone")}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium mb-1">
              {t("date")}
            </label>
            <input
              type={dateInputType}
              name="date"
              id="date"
              placeholder={t("placeholders.date")}
              value={form.date}
              onFocus={() => setDateInputType("date")}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            />
          </div>
        </div>

        <div className="space-y-[30px]">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              {t("email")}
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("placeholders.email")}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-medium mb-1">
              {t("service")}
            </label>
            <select
              name="service"
              id="service"
              value={form.service}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            >
              <option value="">{t("placeholders.service")}</option>
              {serviceOptions.map((opt, index) => (
                <option key={index} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium mb-1">
              {t("time")}
            </label>
            <input
              type={timeInputType}
              name="time"
              id="time"
              placeholder={t("placeholders.time")}
              value={form.time}
              onFocus={() => setTimeInputType("time")}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white text-foreground/40 rounded-lg focus:ring-2 focus:ring-myOrange focus:border-transparent"
              required
            />
          </div>
        </div>

        <div className="md:col-span-2 flex justify-center">
          <button
            type="submit"
            className="mt-4 px-8 py-3 bg-myOrange text-white font-semibold rounded-full hover:bg-opacity-90 transition"
          >
            {t("submit")}
          </button>
        </div>
      </form>
    </div>
  );
}
