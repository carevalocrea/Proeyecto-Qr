import { useState } from "react";
import Button from "../components/Button";

export default function DashboardPage() {
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [modalMessage, setModalMessage] = useState<string | null>(null);
  const closeModal = () => setModalMessage(null);

  const generateQr = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://tu-api.com/generate-qr", {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Error al generar QR");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob); 
      setQrImage(url);
    } catch (error) {
      console.error(error);
        setModalMessage("No se pudo generar el QR");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Generación de pagos mediante QR</h1>

      <Button
        text={loading ? "Generando QR..." : "Generar QR"}
        onClick={generateQr}
        disabled={loading}
      />

      {qrImage && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Código QR:</h2>
          <img src={qrImage} alt="Código QR" className="border p-2" />
        </div>
      )}

      {modalMessage && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-sm text-center">
            <p className="mb-4">{modalMessage}</p>
            <Button text="Cerrar" onClick={closeModal} />
          </div>
        </div>
      )}
    </div>
  );
}
