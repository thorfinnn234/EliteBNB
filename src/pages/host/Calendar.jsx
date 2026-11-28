import { useEffect, useState } from "react";
import { propertyService } from "../../services/propertyService";
import api from "../../services/api";

export default function Calendar() {
  const [properties, setProperties] = useState([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [blockedDates, setBlockedDates] = useState([]);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const [loadingProperties, setLoadingProperties] = useState(true);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadHostProperties = async () => {
    try {
      setLoadingProperties(true);
      setError("");

      const response = await propertyService.getMyProperties();

      setProperties(response.data);

      if (response.data.length > 0) {
        setSelectedPropertyId(String(response.data[0].id));
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load your properties."
      );
    } finally {
      setLoadingProperties(false);
    }
  };

  const loadAvailability = async (propertyId) => {
    if (!propertyId) return;

    try {
      setLoadingAvailability(true);
      setError("");

      const response = await api.get(
        `/properties/${propertyId}/availability`
      );

      // Ensure blockedDates is always an array
      const data = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setBlockedDates(data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load availability."
      );
      // Set to empty array on error
      setBlockedDates([]);
    } finally {
      setLoadingAvailability(false);
    }
  };

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      loadHostProperties();
    }, 0);

    return () => window.clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    if (selectedPropertyId) {
      const loadTimer = window.setTimeout(() => {
        loadAvailability(selectedPropertyId);
      }, 0);

      return () => window.clearTimeout(loadTimer);
    }
  }, [selectedPropertyId]);

  const handleBlockDates = async (event) => {
    event.preventDefault();

    if (!selectedPropertyId) {
      setError("Please select a property.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Start date and end date are required.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await api.post(
        `/properties/${selectedPropertyId}/availability/block`,
        {
          startDate,
          endDate,
          reason,
        }
      );

      setStartDate("");
      setEndDate("");
      setReason("");

      await loadAvailability(selectedPropertyId);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to block these dates."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleUnblock = async (blockId) => {
    const confirmed = window.confirm(
      "Make these dates available again?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await api.delete(
        `/properties/${selectedPropertyId}/availability/${blockId}`
      );

      setBlockedDates((current) =>
        current.filter((block) => block.id !== blockId)
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to unblock these dates."
      );
    }
  };

  return (
    <section className="min-h-[50vh] bg-ivory p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            HOST
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-navy">
            Calendar
          </h1>

          <p className="mt-2 text-slate">
            Control when your properties are available for guests.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loadingProperties ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center text-slate">
            Loading properties...
          </div>
        ) : properties.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center">
            <h2 className="text-lg font-bold text-navy">
              No properties found
            </h2>

            <p className="mt-2 text-sm text-slate">
              Create a listing before managing availability.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-navy">
                Block dates
              </h2>

              <p className="mt-2 text-sm text-slate">
                Prevent guests from booking a property during a specific period.
              </p>

              <form
                onSubmit={handleBlockDates}
                className="mt-6 space-y-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-semibold text-charcoal">
                    Property
                  </label>

                  <select
                    value={selectedPropertyId}
                    onChange={(event) =>
                      setSelectedPropertyId(event.target.value)
                    }
                    className="pr-10 w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-navy"
                  >
                    {properties.map((property) => (
                      <option
                        key={property.id}
                        value={property.id}
                      >
                        {property.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-charcoal">
                    Start date
                  </label>

                  <input
                    type="date"
                    value={startDate}
                    onChange={(event) =>
                      setStartDate(event.target.value)
                    }
                    className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-sm outline-none focus:border-navy"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-charcoal">
                    End date
                  </label>

                  <input
                    type="date"
                    value={endDate}
                    onChange={(event) =>
                      setEndDate(event.target.value)
                    }
                    className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-sm outline-none focus:border-navy"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-charcoal">
                    Reason
                  </label>

                  <textarea
                    value={reason}
                    onChange={(event) =>
                      setReason(event.target.value)
                    }
                    placeholder="Maintenance, owner stay, renovation..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-[#D1D5DB] px-4 py-3 text-sm outline-none focus:border-navy"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  {submitting
                    ? "Blocking..."
                    : "Block dates"}
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-navy">
                    Blocked periods
                  </h2>

                  <p className="mt-1 text-sm text-slate">
                    These dates cannot currently be booked by guests.
                  </p>
                </div>

                <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-navy">
                  {blockedDates.length} blocked
                </span>
              </div>

              {loadingAvailability ? (
                <div className="py-12 text-center text-slate">
                  Loading availability...
                </div>
              ) : blockedDates.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-[#D1D5DB] p-8 text-center">
                  <p className="font-semibold text-navy">
                    No blocked dates
                  </p>

                  <p className="mt-1 text-sm text-slate">
                    This property is currently open for booking.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {blockedDates.map((block) => (
                    <div
                      key={block.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E7EB] p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-semibold text-navy">
                          {block.startDate} → {block.endDate}
                        </p>

                        <p className="mt-1 text-sm text-slate">
                          {block.reason ||
                            "No reason provided"}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          handleUnblock(block.id)
                        }
                        className="rounded-xl border border-gold px-4 py-2 text-sm font-semibold text-navy transition hover:bg-ivory"
                      >
                        Unblock
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
