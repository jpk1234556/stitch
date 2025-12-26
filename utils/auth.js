import supabase from '../../supabaseClient';

// Check if user has an active session
export async function checkUserSession() {
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error) {
    console.error('Error getting session:', error);
    return { user: null, session: null, error };
  }
  
  return { user: session?.user || null, session: session || null, error: null };
}

// Set up authentication state listener
export function setupAuthListener(callback) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
}

// Sign in with email and password
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  return { user: data?.user || null, session: data?.session || null, error };
}

// Sign up with email and password
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  
  return { user: data?.user || null, session: data?.session || null, error };
}

// Sign out
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  
  return { success: !error, error };
}

// Get current user
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  
  return { user, error };
}