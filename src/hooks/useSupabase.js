import { useState, useEffect, useCallback } from 'react';
import { supabase, supabaseAuthAPI, storageAPI, realtimeAPI } from '../services/supabase';
import { authAPI } from '../services/api';

/**
 * Hook for managing Supabase authentication with NestJS backend sync
 * Uses Supabase as secondary auth provider while keeping NestJS as primary
 */
export const useSupabaseAuth = () => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth listener on mount
  useEffect(() => {
    // Get initial session
    supabaseAuthAPI.getCurrentSession().then((session) => {
      setSession(session);
      setUser(session?.user || null);
      setLoading(false);
    });

    // Listen to auth state changes
    const { data: authListener } = supabaseAuthAPI.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user || null);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(
    async (email, password) => {
      try {
        setLoading(true);
        setError(null);

        // Sign in with NestJS backend (primary)
        const nestResponse = await authAPI.login(email, password);

        // Also sign in with Supabase (secondary)
        // Note: Supabase users must be created first via admin panel
        try {
          await supabaseAuthAPI.signIn(email, password);
        } catch (supError) {
          console.warn('Supabase sign in skipped:', supError.message);
        }

        return nestResponse;
      } catch (err) {
        setError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      setLoading(true);
      
      // Sign out from NestJS
      await authAPI.logout();

      // Sign out from Supabase
      await supabaseAuthAPI.signOut();

      setUser(null);
      setSession(null);
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    user,
    session,
    loading,
    error,
    signIn,
    signOut,
    isAuthenticated: !!user || !!session,
  };
};

/**
 * Hook for uploading and managing files via Supabase Storage
 */
export const useSupabaseStorage = (bucketName = 'uploads') => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const uploadFile = useCallback(
    async (file, customPath = null) => {
      try {
        setUploading(true);
        setError(null);
        setProgress(0);

        // Generate file path
        const timestamp = new Date().getTime();
        const filePath = customPath || `${timestamp}-${file.name}`;

        // Simulate progress (Supabase doesn't provide native progress)
        const progressInterval = setInterval(() => {
          setProgress((prev) => (prev < 90 ? prev + 10 : prev));
        }, 100);

        // Upload file
        const result = await storageAPI.uploadFile(bucketName, filePath, file);

        clearInterval(progressInterval);
        setProgress(100);

        // Get public URL
        const publicUrl = storageAPI.getPublicUrl(bucketName, filePath);

        return {
          path: result.path,
          fullPath: result.fullPath,
          publicUrl,
        };
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setUploading(false);
      }
    },
    [bucketName]
  );

  const deleteFile = useCallback(
    async (filePath) => {
      try {
        setError(null);
        await storageAPI.deleteFile(bucketName, filePath);
        return true;
      } catch (err) {
        setError(err.message);
        throw err;
      }
    },
    [bucketName]
  );

  const getPublicUrl = useCallback(
    (filePath) => {
      return storageAPI.getPublicUrl(bucketName, filePath);
    },
    [bucketName]
  );

  return {
    uploadFile,
    deleteFile,
    getPublicUrl,
    uploading,
    error,
    progress,
  };
};

/**
 * Hook for real-time database subscriptions via Supabase
 */
export const useSupabaseRealtime = (table, callback = null) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    try {
      setLoading(true);

      // Subscribe to realtime changes
      const sub = realtimeAPI.subscribe(table, (payload) => {
        if (callback) {
          callback(payload);
        }

        // Update local state based on event type
        switch (payload.eventType) {
          case 'INSERT':
            setData((prev) => [...prev, payload.new]);
            break;
          case 'UPDATE':
            setData((prev) =>
              prev.map((item) => (item.id === payload.new.id ? payload.new : item))
            );
            break;
          case 'DELETE':
            setData((prev) => prev.filter((item) => item.id !== payload.old.id));
            break;
          default:
            break;
        }
      });

      setSubscription(sub);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }

    return () => {
      if (subscription) {
        realtimeAPI.unsubscribe(subscription);
      }
    };
  }, [table, callback]);

  return {
    data,
    loading,
    error,
    subscription,
  };
};

/**
 * Hook for Supabase client direct access (for advanced queries)
 */
export const useSupabaseClient = () => {
  return supabase;
};
