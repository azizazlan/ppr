import { Component } from "solid-js";
import { useNavigate } from "@solidjs/router";

const Dashboard: Component = () => {
  const navigate = useNavigate();

  return (
    <div class="w-full min-h-full px-6 py-6">
      {/* Page title */}
      <h1 class="text-2xl font-semibold text-gray-800 mb-6">
        {import.meta.env.VITE_SLD_MODULE_DESC}
      </h1>

      <div class="max-w-6xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Data Pengesahan Card */}
          <div class="bg-white border border-gray-300 rounded-lg p-6
                      hover:shadow-md transition-shadow">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">
              Data Pengesahan
            </h3>

            <p class="text-sm text-gray-600 mb-6 leading-relaxed">
              Memasukkan data pengesahan dan pemasangan SLD bagi kenderaan
              yang telah diperiksa.
            </p>

            <div class="flex flex-col sm:flex-row gap-3">
              {/* Primary action */}
              <button
                onClick={() => navigate("/verification-data")}
                class="inline-flex justify-center items-center
                       bg-blue-600 hover:bg-blue-700
                       text-white px-5 py-2 rounded-md text-sm font-medium
                       transition"
              >
                Masukkan Data Pengesahan
              </button>

              {/* Secondary action */}
              <button
                onClick={() => navigate("/upload-report")}
                class="inline-flex justify-center items-center
                       border border-blue-600 text-blue-600
                       hover:bg-blue-50
                       px-5 py-2 rounded-md text-sm font-medium
                       transition"
              >
                Muat Naik Laporan Kefungsian
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
