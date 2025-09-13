const { createClient } = require('@supabase/supabase-js');

function createSupabaseClient() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY must be set in environment variables');
  }
  
  return createClient(supabaseUrl, supabaseKey);
}

async function uploadFileToSupabase({ file, fileName, bucketName = 'products' }) {
  const supabase = createSupabaseClient();
  
  // Try to create bucket (ignore error if it already exists)
  try {
    await supabase.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: ['image/*'],
      fileSizeLimit: 5242880 // 5MB
    });
  } catch (error) {
    // Bucket might already exist, continue
    console.log('Bucket creation skipped:', error.message);
  }
  
  // Upload file directly
  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: true // Allow overwrite
    });
    
  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }
  
  // Get public URL
  const { data: urlData } = supabase.storage
    .from(bucketName)
    .getPublicUrl(data.path);
    
  return {
    url: urlData.publicUrl,
    path: data.path,
    bucket: bucketName
  };
}

module.exports = { uploadFileToSupabase };
