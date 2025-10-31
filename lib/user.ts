import { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

export const ensureUserExists = async (user: User): Promise<void> => {
  if (!user) return;

  try {
    const { data: existing, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      console.error('Fetch error:', fetchError.message);
      return;
    }

    if (!existing) {
      const { error: insertError } = await supabase
        .from('users')
        .insert({
          id: user.id,
          name: user.email,
        });

      if (insertError) {
        console.error('Insert error:', insertError.message);
      } else {
        console.log('✅ User added to Supabase!');
      }
    }
  } catch (err) {
    console.error('Unexpected error:', err);
  }
};