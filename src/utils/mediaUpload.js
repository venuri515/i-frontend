import { createClient } from '@supabase/supabase-js';

// Accessing Vite environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

const uploadImage = async (file) => {
  if (!file) return null;

  // Create a unique filename to prevent overwriting existing hardware images
  const fileName = `${Date.now()}_${file.name}`;
  
  const { data, error } = await supabase.storage
    .from('images') // Using your bucket named 'images'
    .upload(fileName, file);

  if (error) {
    console.error("Supabase Upload Error:", error.message);
    throw error;
  }

  // Generate the public URL to save in MongoDB
  const { data: publicUrlData } = supabase.storage
    .from('images')
    .getPublicUrl(fileName);

  return publicUrlData.publicUrl;
};

export default uploadImage;