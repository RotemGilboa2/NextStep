import { base44 } from "@/api/base44Client";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function getDegrees() {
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
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function initUserProgress(user) {
  try {
    const response = await fetch(`${BASE_URL}/users/progress/init`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        uid: user.id,
        email: user.email,
        display_name: user.full_name,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function getUserProgress(uid) {
  try {
    const response = await fetch(`${BASE_URL}/users/${uid}/progress`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      success: true,
      data: data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function sendChatMessage(data) {
  try {
    const response = await fetch(`${BASE_URL}/mentor/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(`HTTP ${response.status}: ${response.statusText} - ${JSON.stringify(errorBody)}`);
    }

    const result = await response.json();
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      requestData: data,
    };
  }
}