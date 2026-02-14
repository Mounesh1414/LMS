import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials in environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============================================
// Supabase Storage API
// ============================================
export const storageAPI = {
  // Upload file to storage bucket
  uploadFile: async (bucketName, filePath, file) => {
    try {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  },

  // Download file from storage
  downloadFile: async (bucketName, filePath) => {
    try {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .download(filePath);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Download error:', error);
      throw error;
    }
  },

  // Get public URL for a file
  getPublicUrl: (bucketName, filePath) => {
    const { data } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);
    return data.publicUrl;
  },

  // Delete file from storage
  deleteFile: async (bucketName, filePath) => {
    try {
      const { error } = await supabase.storage
        .from(bucketName)
        .remove([filePath]);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Delete error:', error);
      throw error;
    }
  },

  // List files in bucket
  listFiles: async (bucketName, options = {}) => {
    try {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .list(options.path || '', options);

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('List error:', error);
      throw error;
    }
  },
};

// ============================================
// Supabase Realtime API (Database)
// ============================================
export const realtimeAPI = {
  // Subscribe to realtime changes
  subscribe: (table, callback, filter = null) => {
    let subscription = supabase
      .from(table)
      .on('*', (payload) => {
        callback(payload);
      })
      .subscribe();

    return subscription;
  },

  // Unsubscribe from realtime updates
  unsubscribe: (subscription) => {
    if (subscription) {
      supabase.removeSubscription(subscription);
    }
  },
};

// ============================================
// Supabase Authentication Extensions
// ============================================
export const supabaseAuthAPI = {
  // Sign up with email/password
  signUp: async (email, password, metadata = {}) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  },

  // Sign in with email/password
  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  },

  // Get current user session
  getCurrentSession: async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session;
    } catch (error) {
      console.error('Session error:', error);
      return null;
    }
  },

  // Get current authenticated user
  getCurrentUser: async () => {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user;
    } catch (error) {
      console.error('User error:', error);
      return null;
    }
  },

  // Sign out
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  },

  // Listen to auth state changes
  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
  },

  // Send password reset email
  resetPassword: async (email) => {
    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Password reset error:', error);
      throw error;
    }
  },

  // Update password
  updatePassword: async (newPassword) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Update password error:', error);
      throw error;
    }
  },
};

// Export Supabase client for direct access if needed
export default supabase;
