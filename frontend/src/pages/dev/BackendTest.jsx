import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, XCircle, Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export default function BackendTest() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const testConnection = async () => {
  setLoading(true);
  setResult(null);

  try {
    const response = await fetch(`${BASE_URL}/career/degrees`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setResult({
        success: true,
        message: "Backend connected successfully",
        data: data,
      });
    } catch (error) {
      setResult({
        success: false,
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <button
            onClick={() => navigate("/")}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-heading text-2xl font-bold">Backend Connection Test</h1>
            <p className="text-xs text-muted-foreground">NextStep FastAPI Integration</p>
          </div>
        </motion.div>

        {/* Test Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-primary" />
              Test Backend Connection
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p className="mb-2">
                <strong>Base URL:</strong> {BASE_URL}
              </p>
              <p>
                <strong>Endpoint:</strong> GET /career/degrees
              </p>
            </div>

            <Button
              onClick={testConnection}
              disabled={loading}
              className="w-full h-12 rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Testing Connection...
                </>
              ) : (
                "Test Backend Connection"
              )}
            </Button>

            {/* Results */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border ${
                  result.success
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  {result.success ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span
                    className={`font-semibold ${
                      result.success ? "text-green-800" : "text-red-800"
                    }`}
                  >
                    {result.message}
                  </span>
                </div>

                {result.success && result.data && (
                  <div className="bg-white rounded-lg p-3 border border-green-200">
                    <p className="text-xs font-semibold text-green-800 mb-2">
                      Response:
                    </p>
                    <pre className="text-xs text-gray-700 overflow-auto">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </div>
                )}

                {!result.success && (
                  <div className="bg-white rounded-lg p-3 border border-red-200">
                    <p className="text-xs font-semibold text-red-800 mb-2">
                      Error Details:
                    </p>
                    <pre className="text-xs text-gray-700 overflow-auto whitespace-pre-wrap">
                      {result.message}
                    </pre>
                  </div>
                )}
              </motion.div>
            )}
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-sm font-semibold mb-2">Next Steps:</h3>
            <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Click "Test Backend Connection" to verify connectivity</li>
              <li>If successful, the degrees will be displayed above</li>
              <li>If failed, check the error message and backend status</li>
              <li>Once working, we can integrate with the rest of the app</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}