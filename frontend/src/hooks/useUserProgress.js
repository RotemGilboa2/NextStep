import { useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { initUserProgress, getUserProgress } from '@/backend/NextStepAPI';

export default function useUserProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [backendProgress, setBackendProgress] = useState(null);

  const loadProgress = useCallback(async () => {
    setLoading(true);
    const me = await base44.auth.me();
    setUser(me);
    
    // Initialize backend progress
    const initResult = await initUserProgress(me);
    if (initResult.success) {
      console.log("Backend init:", initResult.data);
    } else {
      console.error("Failed to initialize backend:", initResult.error);
    }
    
    // Load progress from backend
    const progressResult = await getUserProgress(me.id);
    if (progressResult.success) {
      setBackendProgress(progressResult.data);
      console.log("Backend progress loaded:", progressResult.data);
    } else {
      console.error("Failed to load backend progress:", progressResult.error);
    }
    
    const records = await base44.entities.UserProgress.filter({ user_email: me.email });
    if (records.length > 0) {
      setProgress(records[0]);
    } else {
      const newProgress = await base44.entities.UserProgress.create({
        user_email: me.email,
        degree: "",
        selected_job_paths: [],
        completed_stages: [],
        progress_percentage: 0,
        profile_image_url: ""
      });
      setProgress(newProgress);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  const updateProgress = async (data) => {
    if (!progress) return;
    const updated = await base44.entities.UserProgress.update(progress.id, data);
    setProgress(updated);
    return updated;
  };

  const completeStage = async (stageNum) => {
    if (!progress) return;
    const stages = progress.completed_stages || [];
    if (!stages.includes(stageNum)) {
      stages.push(stageNum);
    }
    const pct = Math.round((stages.length / 3) * 100);
    return updateProgress({ completed_stages: stages, progress_percentage: pct });
  };

  const isStageCompleted = (stageNum) => {
    return (progress?.completed_stages || []).includes(stageNum);
  };

  const isStageUnlocked = (stageNum) => {
    const completed = progress?.completed_stages || [];
    if (stageNum === 1) return true;
    if (stageNum === 2) return completed.includes(1);
    if (stageNum === 3) return completed.includes(2);
    return false;
  };

  return {
    progress,
    loading,
    user,
    backendProgress,
    updateProgress,
    completeStage,
    isStageCompleted,
    isStageUnlocked,
    reload: loadProgress
  };
}