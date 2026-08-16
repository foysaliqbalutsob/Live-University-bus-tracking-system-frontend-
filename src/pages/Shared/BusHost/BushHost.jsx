import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

const API_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";
  
const BusHost = () => {
  const navigate = useNavigate();

  const [busId, setBusId] = useState("BUS-01");

  const [isHosting, setIsHosting] = useState(false);

  const [loading, setLoading] = useState(false);

  const [location, setLocation] = useState(null);

  const [accuracy, setAccuracy] = useState(null);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const watchIdRef = useRef(null);

  const hostIdRef = useRef(null);

  // =====================================================
  // CREATE UNIQUE HOST ID
  // =====================================================

  useEffect(() => {
    let savedHostId = localStorage.getItem("unitransit-host-id");

    if (!savedHostId) {
      savedHostId =
        "HOST-" +
        Date.now() +
        "-" +
        Math.random()
          .toString(36)
          .substring(2, 8);

      localStorage.setItem(
        "unitransit-host-id",
        savedHostId
      );
    }

    hostIdRef.current = savedHostId;

    return () => {
      stopWatching();
    };
  }, []);

  // =====================================================
  // GET PHONE LOCATION
  // =====================================================

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(
          new Error(
            "এই device/browser GPS support করে না।"
          )
        );

        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve(position);
        },

        (err) => {
          let msg = "Location পাওয়া যায়নি।";

          if (err.code === 1) {
            msg =
              "Location permission দেওয়া হয়নি। Browser settings থেকে Location Allow করুন।";
          }

          if (err.code === 2) {
            msg =
              "বর্তমানে আপনার location পাওয়া যাচ্ছে না।";
          }

          if (err.code === 3) {
            msg =
              "Location request timeout হয়েছে। আবার চেষ্টা করুন।";
          }

          reject(new Error(msg));
        },

        {
          enableHighAccuracy: true,

          timeout: 15000,

          maximumAge: 0
        }
      );
    });
  };

  // =====================================================
  // SEND LOCATION TO BACKEND
  // =====================================================

  const sendLocationToServer = async (position) => {
    try {
      const lat = position.coords.latitude;

      const lng = position.coords.longitude;

      const accuracyValue =
        position.coords.accuracy || 0;

      const speed =
        position.coords.speed != null
          ? position.coords.speed * 3.6
          : 0;

      const locationData = {
        busId,

        hostId: hostIdRef.current,

        hostName: "Phone Host",

        lat,

        lng,

        speed,

        accuracy: accuracyValue
      };

      const response = await fetch(
        `${API_URL}/api/bus/host/location`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify(
            locationData
          )
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Location update failed"
        );
      }

      setLocation({
        lat,
        lng
      });

      setAccuracy(
        Math.round(accuracyValue)
      );

      setMessage(
        "📡 Location successfully updated"
      );
    } catch (err) {
      console.error(
        "Location upload error:",
        err
      );

      setError(
        err.message ||
          "Location server-এ পাঠানো যায়নি।"
      );
    }
  };

  // =====================================================
  // START GPS WATCH
  // =====================================================

  const startWatching = () => {
    if (!navigator.geolocation) {
      setError(
        "আপনার phone/browser GPS support করে না।"
      );

      return;
    }

    watchIdRef.current =
      navigator.geolocation.watchPosition(
        async (position) => {
          await sendLocationToServer(
            position
          );
        },

        (err) => {
          console.error(
            "GPS Watch Error:",
            err
          );

          if (err.code === 1) {
            setError(
              "Location permission বন্ধ আছে।"
            );
          } else {
            setError(
              "GPS location পাওয়া যাচ্ছে না।"
            );
          }
        },

        {
          enableHighAccuracy: true,

          timeout: 15000,

          maximumAge: 3000
        }
      );
  };

  // =====================================================
  // STOP GPS WATCH
  // =====================================================

  const stopWatching = () => {
    if (
      watchIdRef.current !== null &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(
        watchIdRef.current
      );

      watchIdRef.current = null;
    }
  };

  // =====================================================
  // START HOSTING
  // =====================================================

  const startHosting = async () => {
    setLoading(true);

    setError("");

    setMessage("");

    try {
      // First get location
      const position =
        await getCurrentLocation();

      const lat =
        position.coords.latitude;

      const lng =
        position.coords.longitude;

      const accuracyValue =
        position.coords.accuracy || 0;

      const speed =
        position.coords.speed != null
          ? position.coords.speed * 3.6
          : 0;

      // ============================================
      // START HOST REQUEST
      // ============================================

      const response = await fetch(
        `${API_URL}/api/bus/host/start`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            busId,

            hostId:
              hostIdRef.current,

            hostName:
              "Phone Host",

            lat,

            lng,

            speed,

            accuracy:
              accuracyValue
          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Host start করা যায়নি।"
        );
      }

      // ============================================
      // UI UPDATE
      // ============================================

      setLocation({
        lat,
        lng
      });

      setAccuracy(
        Math.round(accuracyValue)
      );

      setIsHosting(true);

      setMessage(
        "🟢 আপনি এখন Bus Host!"
      );

      // ============================================
      // START CONTINUOUS GPS
      // ============================================

      startWatching();

    } catch (err) {
      console.error(
        "Start hosting error:",
        err
      );

      setError(
        err.message ||
          "Host start করা যায়নি।"
      );
    }

    setLoading(false);
  };

  // =====================================================
  // STOP HOSTING
  // =====================================================

  const stopHosting = async () => {
    setLoading(true);

    setError("");

    try {
      const response =
        await fetch(
          `${API_URL}/api/bus/host/stop`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              busId,

              hostId:
                hostIdRef.current
            })
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Host stop করা যায়নি।"
        );
      }

      stopWatching();

      setIsHosting(false);

      setLocation(null);

      setAccuracy(null);

      setMessage(
        "🔴 Bus hosting বন্ধ হয়েছে।"
      );

    } catch (err) {
      console.error(
        "Stop hosting error:",
        err
      );

      setError(
        err.message ||
          "Host stop করা যায়নি।"
      );
    }

    setLoading(false);
  };

  // =====================================================
  // COMPONENT
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950">

      <div className="mx-auto max-w-2xl">

        {/* HEADER */}

        <div className="mb-8 text-center">

          <div className="mb-3 text-5xl">
            📱🚌
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Host a Bus
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            আপনার ফোনের GPS ব্যবহার করে Bus-এর
            Live Location শেয়ার করুন।
          </p>

        </div>


        {/* MAIN CARD */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 md:p-8">

          {/* BUS SELECT */}

          <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">
            Select Bus
          </label>

          <select
            value={busId}
            onChange={(e) =>
              setBusId(e.target.value)
            }
            disabled={isHosting}
            className="mb-6 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >

            <option value="BUS-01">
              BUS-01
            </option>

            <option value="BUS-02">
              BUS-02
            </option>

            <option value="BUS-03">
              BUS-03
            </option>

          </select>


          {/* STATUS */}

          <div
            className={`mb-6 rounded-2xl p-5 ${
              isHosting
                ? "bg-green-50 dark:bg-green-950/30"
                : "bg-slate-50 dark:bg-slate-800"
            }`}
          >

            <div className="flex items-center gap-3">

              <div
                className={`h-4 w-4 rounded-full ${
                  isHosting
                    ? "animate-pulse bg-green-500"
                    : "bg-slate-400"
                }`}
              />

              <div>

                <p className="font-bold text-slate-900 dark:text-white">

                  {isHosting
                    ? "Hosting Active"
                    : "Hosting Inactive"}

                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">

                  {isHosting
                    ? `You are sharing ${busId} location`
                    : "Your phone is not sharing location"}

                </p>

              </div>

            </div>

          </div>


          {/* LOCATION INFO */}

          {location && (

            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

              <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">

                <p className="text-xs font-semibold text-slate-500">
                  Latitude
                </p>

                <p className="mt-1 font-mono font-bold text-blue-600 dark:text-blue-400">

                  {location.lat.toFixed(6)}

                </p>

              </div>


              <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">

                <p className="text-xs font-semibold text-slate-500">
                  Longitude
                </p>

                <p className="mt-1 font-mono font-bold text-blue-600 dark:text-blue-400">

                  {location.lng.toFixed(6)}

                </p>

              </div>


              <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950/30">

                <p className="text-xs font-semibold text-slate-500">
                  Accuracy
                </p>

                <p className="mt-1 font-bold text-blue-600 dark:text-blue-400">

                  ± {accuracy || 0} m

                </p>

              </div>

            </div>

          )}


          {/* MESSAGE */}

          {message && (

            <div className="mb-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 dark:bg-green-950/30 dark:text-green-400">

              {message}

            </div>

          )}


          {/* ERROR */}

          {error && (

            <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 dark:bg-red-950/30 dark:text-red-400">

              ⚠️ {error}

            </div>

          )}


          {/* START BUTTON */}

          {!isHosting ? (

            <button
              onClick={startHosting}
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 px-5 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading
                ? "📡 Getting GPS..."
                : "📍 Start Hosting"}

            </button>

          ) : (

            <button
              onClick={stopHosting}
              disabled={loading}
              className="w-full rounded-xl bg-red-500 px-5 py-4 font-bold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-600 disabled:opacity-60"
            >

              {loading
                ? "Stopping..."
                : "🛑 Stop Hosting"}

            </button>

          )}


          {/* INFO */}

          <div className="mt-6 rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">

            <h3 className="mb-3 font-bold text-slate-900 dark:text-white">
              How it works
            </h3>

            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">

              <p>
                1️⃣ আপনার Bus select করুন।
              </p>

              <p>
                2️⃣ <b>Start Hosting</b> চাপুন।
              </p>

              <p>
                3️⃣ Browser location permission
                Allow করুন।
              </p>

              <p>
                4️⃣ আপনার phone GPS Bus-এর
                live location হিসেবে কাজ করবে।
              </p>

              <p>
                5️⃣ আপনি যেখানে যাবেন,
                Bus marker-ও সেখানে যাবে।
              </p>

            </div>

          </div>


          {/* BACK */}

          <button
            onClick={() => navigate("/")}
            className="mt-5 w-full rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            ← Back to Live Map
          </button>

        </div>

      </div>

    </div>
  );
};

export default BusHost;