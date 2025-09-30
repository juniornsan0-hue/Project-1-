import { createClient } from '@supabase/supabase-js';
import type { UserProfile } from '../types/supabase';


const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

// Reservation functions
export async function createReservation(reservationData: any) {
  const { data, error } = await supabase
    .from('reservations')
    .insert(reservationData)
    .select()
    .single();
  return { data, error };
}

export async function updateReservation(id: string, updates: any) {
  const { data, error } = await supabase
    .from('reservations')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  return { data, error };
}

export async function getReservations(filters: any = {}) {
  const query = supabase
    .from('reservations')
    .select(`
      *,
      customers (*),
      tables (*)
    `);

  // Apply filters
  if (filters.date) {
    query.eq('date', filters.date);
  }
  if (filters.status) {
    query.eq('status', filters.status);
  }

  const { data, error } = await query;
  return { data, error };
}

// Customer functions
export async function createCustomer(customerData: any) {
  const { data, error } = await supabase
    .from('customers')
    .insert(customerData)
    .select()
    .single();
  return { data, error };
}

export async function updateCustomer(id: string, updates: any) {
  const { data, error } = await supabase
    .from('customers')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  return { data, error };
}

export async function getCustomers(search?: string) {
  let query = supabase.from('customers').select('*');

  if (search) {
    query = query.or(`
      first_name.ilike.%${search}%,
      last_name.ilike.%${search}%,
      email.ilike.%${search}%,
      phone.ilike.%${search}%
    `);
  }

  const { data, error } = await query;
  return { data, error };
}

// Table functions
export async function getTables() {
  const { data, error } = await supabase
    .from('tables')
    .select('*')
    .order('name');
  return { data, error };
}

export async function updateTable(id: string, updates: any) {
  const { data, error } = await supabase
    .from('tables')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  return { data, error };
}

// Notification functions
export async function createNotification(notificationData: any) {
  const { data, error } = await supabase
    .from('notifications')
    .insert(notificationData)
    .select()
    .single();
  return { data, error };
}

export async function getNotifications(reservationId: string) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('reservation_id', reservationId)
    .order('created_at', { ascending: false });
  return { data, error };
}