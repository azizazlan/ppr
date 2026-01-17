import { Component, createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { X } from "lucide-solid";

/* ===================== TYPES ===================== */
type VerificationData = {
  // Vehicle
  regNo: string;
  vin: string;
  makeModel: string;
  axleConfig: string;
  tyreSize: string;

  // SLD device
  deviceType: string;
  brand: string;
  model: string;
  serialNo: string;
  firmware: string;
  approvalNo: string;

  // Installation
  installDate: string;
  workshop: string;
  installerAccNo: string;
  installLocation: string;

  // Configuration
  speedLimit: string;
  standard: string;
  calibrationDate: string;

  // Functional test
  staticTest: string;
  roadTestSpeed: string;
  tamper: string;
  sealNo: string;

  // Certifier
  certifierName: string;
  organisation: string;
  certifierId: string;
  verificationDate: string;

  // Remarks
  remarks: string;
};

/* ===================== COMPONENT ===================== */
const VerificationDataPage: Component = () => {
  const navigate = useNavigate();

  const [reportFile, setReportFile] = createSignal<File | null>(null);

  /* ===================== DUMMY DATA ===================== */
  const [data, setData] = createSignal<VerificationData>({
    // Vehicle
    regNo: "BKL 8123",
    vin: "WDB96340310123456",
    makeModel: "Volvo FH 540",
    axleConfig: "6x4",
    tyreSize: "295/80R22.5",

    // SLD device
    deviceType: "Electronic Speed Limiting Device",
    brand: "VDO",
    model: "SLD-9000",
    serialNo: "VDO-SLD-889912",
    firmware: "v1.2.4",
    approvalNo: "JPJ/SLD/2024/001",

    // Installation
    installDate: "2025-01-10",
    workshop: "ABC Fleet Services Sdn Bhd",
    installerAccNo: "JPJ-ACC-0098",
    installLocation: "Shah Alam",

    // Configuration
    speedLimit: "90",
    standard: "JPJ",
    calibrationDate: "2025-01-10",

    // Functional test
    staticTest: "PASS",
    roadTestSpeed: "89",
    tamper: "No Tampering",
    sealNo: "SEAL-778812",

    // Certifier
    certifierName: "Ahmad bin Ali",
    organisation: "PUSPAKOM",
    certifierId: "CERT-1021",
    verificationDate: "2025-01-11",

    // Remarks
    remarks: "SLD verified and functioning within JPJ specifications.",
  });

  /* ===================== HELPERS ===================== */
  const update =
    (key: keyof VerificationData) =>
      (e: Event & { currentTarget: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement }) => {
        setData({ ...data(), [key]: e.currentTarget.value });
      };

  const handleSubmit = async () => {
    const payload = {
      ...data(),
      reportFile: reportFile(), // send as FormData in real API
    };
    console.log("Submitting payload:", payload);

    // Replace with real API call
    // await fetch("/api/verification", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
    // });

    alert("Dummy data submitted (check console)");
  };

  /* ===================== UI ===================== */
  return (
    <div class="w-full bg-white min-h-full">
      {/* Header */}
      <div class="flex items-center justify-between mb-3">
        <h1 class="text-xl font-semibold text-gray-800">
          SLD Verification Data Entry
        </h1>
        <button
          onClick={() => navigate(-1)}
          class="text-gray-500 hover:text-red-600"
        >
          <X size={20} />
        </button>
      </div>

      <div class="max-w-9xl space-y-1">

        {/* VEHICLE IDENTIFICATION */}
        <section class="section">
          <h2 class="section-title">Vehicle Identification</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><label class="label">Registration No</label><input class="input" value={data().regNo} onInput={update("regNo")} /></div>
            <div><label class="label">VIN / Chassis No</label><input class="input" value={data().vin} onInput={update("vin")} /></div>
            <div><label class="label">Make & Model</label><input class="input" value={data().makeModel} onInput={update("makeModel")} /></div>
            <div><label class="label">Axle Config</label><input class="input" value={data().axleConfig} onInput={update("axleConfig")} /></div>
            <div><label class="label">Tyre Size</label><input class="input" value={data().tyreSize} onInput={update("tyreSize")} /></div>
          </div>
        </section>

        {/* SLD DEVICE */}
        <section class="section">
          <h2 class="section-title">SLD Device Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><label class="label">Device Type</label><input class="input" value={data().deviceType} onInput={update("deviceType")} /></div>
            <div><label class="label">Brand</label><input class="input" value={data().brand} onInput={update("brand")} /></div>
            <div><label class="label">Model</label><input class="input" value={data().model} onInput={update("model")} /></div>
            <div><label class="label">Serial No</label><input class="input" value={data().serialNo} onInput={update("serialNo")} /></div>
            <div><label class="label">Firmware</label><input class="input" value={data().firmware} onInput={update("firmware")} /></div>
            <div><label class="label">Approval No</label><input class="input" value={data().approvalNo} onInput={update("approvalNo")} /></div>
          </div>
        </section>

        {/* INSTALLATION */}
        <section class="section">
          <h2 class="section-title">Installation Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><label class="label">Installation Date</label><input type="date" class="input" value={data().installDate} onInput={update("installDate")} /></div>
            <div><label class="label">Workshop</label><input class="input" value={data().workshop} onInput={update("workshop")} /></div>
            <div><label class="label">Installer Acc No</label><input class="input" value={data().installerAccNo} onInput={update("installerAccNo")} /></div>
            <div><label class="label">Location</label><input class="input" value={data().installLocation} onInput={update("installLocation")} /></div>
          </div>
        </section>

        {/* SPEED CONFIGURATION */}
        <section class="section">
          <h2 class="section-title">Speed Configuration</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><label class="label">Speed Limit (km/h)</label><input class="input" value={data().speedLimit} onInput={update("speedLimit")} /></div>
            <div><label class="label">Standard</label><input class="input" value={data().standard} readonly /></div>
            <div><label class="label">Calibration Date</label><input type="date" class="input" value={data().calibrationDate} onInput={update("calibrationDate")} /></div>
          </div>
        </section>

        {/* FUNCTIONAL TEST */}
        <section class="section">
          <h2 class="section-title">Functional Test</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label class="label">Static Test</label>
              <select class="input" value={data().staticTest} onChange={update("staticTest")}>
                <option>PASS</option>
                <option>FAIL</option>
              </select>
            </div>
            <div><label class="label">Road Test Speed</label><input class="input" value={data().roadTestSpeed} onInput={update("roadTestSpeed")} /></div>
            <div>
              <label class="label">Tamper Detection</label>
              <select class="input" value={data().tamper} onChange={update("tamper")}>
                <option>No Tampering</option>
                <option>Tampering Detected</option>
              </select>
            </div>
            <div><label class="label">Seal No</label><input class="input" value={data().sealNo} onInput={update("sealNo")} /></div>
          </div>
        </section>

        {/* CERTIFIER */}
        <section class="section">
          <h2 class="section-title">Certifier Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div><label class="label">Name</label><input class="input" value={data().certifierName} onInput={update("certifierName")} /></div>
            <div><label class="label">Organisation</label><input class="input" value={data().organisation} onInput={update("organisation")} /></div>
            <div><label class="label">Certifier ID</label><input class="input" value={data().certifierId} onInput={update("certifierId")} /></div>
            <div><label class="label">Verification Date</label><input type="date" class="input" value={data().verificationDate} onInput={update("verificationDate")} /></div>
          </div>
        </section>

        {/* REMARKS */}
        <section class="section">
          <h2 class="section-title">Remarks</h2>
          <textarea class="textarea" rows={3} value={data().remarks} onInput={update("remarks")} />
        </section>

        <section class="section">
          <h2 class="section-title">Supporting Document</h2>

          <div class="max-w-md space-y-2">
            <label class="label">Functional Test Report (PDF only)</label>

            <div class="flex items-center gap-2">
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0] || null;

                  if (file && file.type !== "application/pdf") {
                    alert("Only PDF files are allowed");
                    e.currentTarget.value = "";
                    return;
                  }

                  setReportFile(file);
                }}
                class="block w-full text-sm text-gray-700
               file:mr-4 file:py-2 file:px-4
               file:rounded-md file:border
               file:border-gray-300
               file:bg-gray-100 file:text-gray-700
               hover:file:bg-gray-200
               border border-gray-300 rounded-md"
              />

              {/* Clear button */}
              {reportFile() && (
                <button
                  type="button"
                  onClick={() => {
                    setReportFile(null);
                    const input = document.querySelector(
                      'input[type="file"]'
                    ) as HTMLInputElement | null;
                    if (input) input.value = "";
                  }}
                  class="px-3 py-2 text-sm border border-gray-300
                 rounded-md text-gray-600
                 hover:bg-gray-100 hover:text-red-600
                 transition"
                  title="Clear file"
                >
                  Clear
                </button>
              )}
            </div>

            {reportFile() && (
              <p class="text-xs text-gray-600">
                Selected file: <span class="font-medium">{reportFile()!.name}</span>
              </p>
            )}
          </div>
        </section>

        {/* ACTIONS */}
        <div class="flex justify-end gap-3">
          <button onClick={() => navigate(-1)} class="px-5 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100">
            Cancel
          </button>
          <button onClick={handleSubmit} class="px-6 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerificationDataPage;
